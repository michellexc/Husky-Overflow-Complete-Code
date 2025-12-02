import * as React from 'react';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { OrderType } from '@fake-stack-overflow/shared';

/**
 * Interface representing the props for the OrderButton component.
 *
 * name - The text to be displayed on the button.
 * setQuestionOrder - A function that sets the order of questions based on the message.
 */
interface OrderButtonProps {
  orderType: string;
  setQuestionOrder: (order: OrderType) => void;
}

export default function OrderButtonGroup({ orderType, setQuestionOrder }: OrderButtonProps) {
  const [order, setOrder] = React.useState('newest');

  const handleChange = (event: React.MouseEvent<HTMLElement>, newOrder: string) => {
    setOrder(newOrder);
    // eslint-disable-next-line no-alert
    if (newOrder) {
      setOrder(newOrder);
      orderType = newOrder;
      setQuestionOrder(orderType as OrderType);
    }
    // setQuestionOrder(orderType as OrderType);
  };

  const children = [
    <ToggleButton value='newest' key='newest'>
      Newest
    </ToggleButton>,
    <ToggleButton value='unanswered' key='unanswered'>
      Unanswered
    </ToggleButton>,
    <ToggleButton value='active' key='active'>
      Active
    </ToggleButton>,
    <ToggleButton value='mostViewed' key='mostViewed'>
      Most Viewed
    </ToggleButton>,
  ];

  const control = {
    value: order,
    onChange: handleChange,
    exclusive: true,
  };

  return (
    <Stack spacing={2} sx={{ alignItems: 'center' }}>
      <ToggleButtonGroup size='small' {...control} aria-label='Small sizes'>
        {children}
      </ToggleButtonGroup>
    </Stack>
  );
}
