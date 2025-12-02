import { ObjectId } from 'mongodb';
import { QueryOptions } from 'mongoose';
import {
  DatabaseComment,
  DatabaseQuestion,
  DatabaseTag,
  OrderType,
  PopulatedDatabaseAnswer,
  PopulatedDatabaseQuestion,
  Question,
  QuestionResponse,
  VoteResponse,
} from '../types/types';
import AnswerModel from '../models/answers.model';
import QuestionModel from '../models/questions.model';
import TagModel from '../models/tags.model';
import CommentModel from '../models/comments.model';
import { parseKeyword, parseTags } from '../utils/parse.util';
import { checkTagInQuestion } from './tag.service';
import {
  sortQuestionsByActive,
  sortQuestionsByMostViews,
  sortQuestionsByNewest,
  sortQuestionsByUnanswered,
} from '../utils/sort.util';
import UserModel from '../models/users.model';

/**
 * Checks if keywords exist in a question's title or text.
 * @param {Question} q - The question to check
 * @param {string[]} keywordlist - The keywords to check
 * @returns {boolean} - `true` if any keyword is found
 */
const checkKeywordInQuestion = (q: Question, keywordlist: string[]): boolean => {
  for (const w of keywordlist) {
    if (q.title.includes(w) || q.text.includes(w)) {
      return true;
    }
  }
  return false;
};

/**
 * Retrieves questions ordered by specified criteria.
 * @param {OrderType} order - The order type to filter the questions
 * @returns {Promise<Question[]>} - The ordered list of questions
 */
export const getQuestionsByOrder = async (
  order: OrderType,
): Promise<PopulatedDatabaseQuestion[]> => {
  try {
    const qlist = await QuestionModel.find().populate<{
      tags: DatabaseTag[];
      answers: PopulatedDatabaseAnswer[];
      comments: DatabaseComment[];
    }>([
      { path: 'tags', model: TagModel },
      { path: 'answers', model: AnswerModel, populate: { path: 'comments', model: CommentModel } },
      { path: 'comments', model: CommentModel },
    ]);

    // Convert to plain objects and add signature information
    const questionsWithSignatures = await Promise.all(
      qlist.map(async question => {
        // Use toObject if available, otherwise use the question as is
        const plainQuestion =
          typeof question.toObject === 'function'
            ? question.toObject()
            : (question as unknown as PopulatedDatabaseQuestion);

        // Get the user's signature information for the question author
        try {
          const author = await UserModel.findOne(
            { username: plainQuestion.askedBy },
            'signatureText signatureImage',
          );
          if (author) {
            // Use type assertion to add the authorSignature property
            (plainQuestion as PopulatedDatabaseQuestion).authorSignature = {
              signatureText: author.signatureText,
              signatureImage: author.signatureImage,
            };
          }
        } catch (error) {
          // Continue without the signature
          (plainQuestion as PopulatedDatabaseQuestion).authorSignature = {
            signatureText: '',
            signatureImage: '',
          };
        }

        return plainQuestion;
      }),
    );

    switch (order) {
      case 'active':
        return sortQuestionsByActive(questionsWithSignatures);
      case 'unanswered':
        return sortQuestionsByUnanswered(questionsWithSignatures);
      case 'newest':
        return sortQuestionsByNewest(questionsWithSignatures);
      case 'mostViewed':
      default:
        return sortQuestionsByMostViews(questionsWithSignatures);
    }
  } catch (error) {
    return [];
  }
};

/**
 * Filters questions by the user who asked them.
 * @param {PopulatedDatabaseQuestion[]} qlist - The list of questions
 * @param {string} askedBy - The username to filter by
 * @returns {PopulatedDatabaseQuestion[]} - Filtered questions
 */
export const filterQuestionsByAskedBy = (
  qlist: PopulatedDatabaseQuestion[],
  askedBy: string,
): PopulatedDatabaseQuestion[] => qlist.filter(q => q.askedBy === askedBy);

/**
 * Filters questions by search string containing tags and/or keywords.
 * @param {PopulatedDatabaseQuestion[]} qlist - The list of questions
 * @param {string} search - The search string
 * @returns {PopulatedDatabaseQuestion[]} - Filtered list of questions
 */
export const filterQuestionsBySearch = (
  qlist: PopulatedDatabaseQuestion[],
  search: string,
): PopulatedDatabaseQuestion[] => {
  const searchTags = parseTags(search);
  const searchKeyword = parseKeyword(search);

  return qlist.filter((q: Question) => {
    if (searchKeyword.length === 0 && searchTags.length === 0) {
      return true;
    }

    if (searchKeyword.length === 0) {
      return checkTagInQuestion(q, searchTags);
    }

    if (searchTags.length === 0) {
      return checkKeywordInQuestion(q, searchKeyword);
    }

    return checkKeywordInQuestion(q, searchKeyword) || checkTagInQuestion(q, searchTags);
  });
};

/**
 * Fetches a question by ID and increments its view count.
 * @param {string} qid - The question ID
 * @param {string} username - The username requesting the question
 * @returns {Promise<QuestionResponse | null>} - The question with incremented views or error message
 */
export const fetchAndIncrementQuestionViewsById = async (
  qid: string,
  username: string,
): Promise<PopulatedDatabaseQuestion | { error: string }> => {
  try {
    if (!ObjectId.isValid(qid)) {
      return { error: 'Invalid question ID format' };
    }

    const objectId = new ObjectId(qid);

    // First find the question without updating views to check if it exists
    const existingQuestion = await QuestionModel.findById(objectId);
    if (!existingQuestion) {
      return { error: 'Question not found' };
    }

    // Now fetch with view update and population
    const q: PopulatedDatabaseQuestion | null = await QuestionModel.findOneAndUpdate(
      { _id: objectId },
      { $addToSet: { views: username } },
      { new: true },
    ).populate<{
      tags: DatabaseTag[];
      answers: PopulatedDatabaseAnswer[];
      comments: DatabaseComment[];
    }>([
      { path: 'tags', model: TagModel },
      {
        path: 'answers',
        model: AnswerModel,
        populate: [{ path: 'comments', model: CommentModel }],
      },
      { path: 'comments', model: CommentModel },
    ]);

    if (!q) {
      return { error: 'Question not found' };
    }

    // Convert to plain object
    const plainQuestion = (
      q as PopulatedDatabaseQuestion & { toObject: () => PopulatedDatabaseQuestion }
    ).toObject();

    // Get the user's signature information for the question author
    try {
      const author = await UserModel.findOne(
        { username: plainQuestion.askedBy },
        'username signatureText signatureImage',
      );
      if (author) {
        plainQuestion.authorSignature = {
          signatureText: author.signatureText || '',
          signatureImage: author.signatureImage || '',
        };
      } else {
        plainQuestion.authorSignature = { signatureText: '', signatureImage: '' };
      }
    } catch (error) {
      plainQuestion.authorSignature = { signatureText: '', signatureImage: '' };
    }

    // Get the user's signature information for each answer author in parallel
    if (plainQuestion.answers && plainQuestion.answers.length > 0) {
      try {
        const answerAuthorPromises = plainQuestion.answers.map(
          async (answer: PopulatedDatabaseAnswer) => {
            try {
              const answerAuthor = await UserModel.findOne(
                { username: answer.ansBy },
                'username signatureText signatureImage',
              );
              if (answerAuthor) {
                answer.authorSignature = {
                  signatureText: answerAuthor.signatureText || '',
                  signatureImage: answerAuthor.signatureImage || '',
                };
              } else {
                answer.authorSignature = { signatureText: '', signatureImage: '' };
              }
            } catch (error) {
              answer.authorSignature = { signatureText: '', signatureImage: '' };
            }
            return answer;
          },
        );

        plainQuestion.answers = await Promise.all(answerAuthorPromises);
      } catch (error) {
        // Continue without answer signatures
      }
    }

    return plainQuestion;
  } catch (error) {
    return { error: 'Error when fetching and updating a question' };
  }
};

/**
 * Saves a new question to the database.
 * @param {Question} question - The question to save
 * @returns {Promise<QuestionResponse>} - The saved question or error message
 */
export const saveQuestion = async (question: Question): Promise<QuestionResponse> => {
  try {
    const result: DatabaseQuestion = await QuestionModel.create(question);

    return result;
  } catch (error) {
    return { error: 'Error when saving a question' };
  }
};

/**
 * Adds a vote to a question.
 * @param {string} qid - The question ID
 * @param {string} username - The username who voted
 * @param {'upvote' | 'downvote'} voteType - The vote type
 * @returns {Promise<VoteResponse>} - The updated vote result
 */
export const addVoteToQuestion = async (
  qid: string,
  username: string,
  voteType: 'upvote' | 'downvote',
): Promise<VoteResponse> => {
  let updateOperation: QueryOptions;

  if (voteType === 'upvote') {
    updateOperation = [
      {
        $set: {
          upVotes: {
            $cond: [
              { $in: [username, '$upVotes'] },
              { $filter: { input: '$upVotes', as: 'u', cond: { $ne: ['$$u', username] } } },
              { $concatArrays: ['$upVotes', [username]] },
            ],
          },
          downVotes: {
            $cond: [
              { $in: [username, '$upVotes'] },
              '$downVotes',
              { $filter: { input: '$downVotes', as: 'd', cond: { $ne: ['$$d', username] } } },
            ],
          },
        },
      },
    ];
  } else {
    updateOperation = [
      {
        $set: {
          downVotes: {
            $cond: [
              { $in: [username, '$downVotes'] },
              { $filter: { input: '$downVotes', as: 'd', cond: { $ne: ['$$d', username] } } },
              { $concatArrays: ['$downVotes', [username]] },
            ],
          },
          upVotes: {
            $cond: [
              { $in: [username, '$downVotes'] },
              '$upVotes',
              { $filter: { input: '$upVotes', as: 'u', cond: { $ne: ['$$u', username] } } },
            ],
          },
        },
      },
    ];
  }

  try {
    const result: DatabaseQuestion | null = await QuestionModel.findOneAndUpdate(
      { _id: qid },
      updateOperation,
      { new: true },
    );

    if (!result) {
      return { error: 'Question not found!' };
    }

    let msg = '';

    if (voteType === 'upvote') {
      msg = result.upVotes.includes(username)
        ? 'Question upvoted successfully'
        : 'Upvote cancelled successfully';
    } else {
      msg = result.downVotes.includes(username)
        ? 'Question downvoted successfully'
        : 'Downvote cancelled successfully';
    }

    return {
      msg,
      upVotes: result.upVotes || [],
      downVotes: result.downVotes || [],
    };
  } catch (err) {
    return {
      error:
        voteType === 'upvote'
          ? 'Error when adding upvote to question'
          : 'Error when adding downvote to question',
    };
  }
};
