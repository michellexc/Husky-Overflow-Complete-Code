import React from 'react';
import './index.css';
import { Card, CardContent, Typography, CardActions, Button } from '@mui/material';
import { TagData } from '../../../../types/types';
import useTagSelected from '../../../../hooks/useTagSelected';

/**
 * Props for the Tag component.
 *
 * t - The tag object.
 * clickTag - Function to handle the tag click event.
 */
interface TagProps {
  t: TagData;
  clickTag: (tagName: string) => void;
}

/**
 * Tag component that displays information about a specific tag.
 * The component displays the tag's name, description, and the number of associated questions.
 * It also triggers a click event to handle tag selection.
 *
 * @param t - The tag object .
 * @param clickTag - Function to handle tag clicks.
 */
const TagView = ({ t, clickTag }: TagProps) => {
  const { tag } = useTagSelected(t);

  return (
    <div>
      <Card sx={{ minWidth: 275 }}>
        <CardContent>
          <Typography variant='h5' component='div'>
            {t.name}
          </Typography>
          <Typography variant='body2'>
            {tag.description}
            <br />
          </Typography>
        </CardContent>
        <CardActions>
          <Button
            size='small'
            onClick={() => {
              clickTag(t.name);
            }}>
            {t.qcnt} {t.qcnt > 1 ? 'questions' : 'question'}
          </Button>
        </CardActions>
      </Card>
    </div>
  );
};

export default TagView;
