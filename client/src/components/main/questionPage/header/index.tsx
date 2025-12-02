import React from 'react';
import './index.css';
import { OrderType } from '../../../../types/types';
import AskQuestionButton from '../../askQuestionButton';
import OrderButtonGroup from './orderButton/ordergroup';

/**
 * Interface representing the props for the QuestionHeader component.
 *
 * titleText - The title text displayed at the top of the header.
 * qcnt - The number of questions to be displayed in the header.
 * setQuestionOrder - A function that sets the order of questions based on the selected message.
 */
interface QuestionHeaderProps {
  titleText: string;
  qcnt: number;
  setQuestionOrder: (order: OrderType) => void;
}

/**
 * QuestionHeader component displays the header section for a list of questions.
 * It includes the title, a button to ask a new question, the number of the quesions,
 * and buttons to set the order of questions.
 *
 * @param titleText - The title text to display in the header.
 * @param qcnt - The number of questions displayed in the header.
 * @param setQuestionOrder - Function to set the order of questions based on input message.
 */
const QuestionHeader = ({ titleText, qcnt, setQuestionOrder }: QuestionHeaderProps) => (
  <div>
    <div className='space_between right_padding'>
      <h2>{titleText}</h2>
      <AskQuestionButton />
    </div>
    <div className='space_between right_padding' style={{ marginBottom: '24px' }}>
      <div id='question_count'>{qcnt} questions</div>
      <div className='btns' style={{ position: 'absolute', right: 0, marginRight: '24px' }}>
        <OrderButtonGroup orderType='newest' setQuestionOrder={setQuestionOrder} />
      </div>
    </div>
  </div>
);

export default QuestionHeader;

/*
{Object.keys(orderTypeDisplayName).map(order => (
          <OrderButton
            key={order}
            orderType={order as OrderType}
            setQuestionOrder={setQuestionOrder}
          />
        ))}
*/
