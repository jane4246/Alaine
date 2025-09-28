import { useState } from 'react';
import { PaymentModal } from '../PaymentModal';
import { Button } from '@/components/ui/button';

export default function PaymentModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setIsOpen(true)}>
        Open Payment Modal
      </Button>
      
      <PaymentModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        topicTitle="Advanced Mathematics"
        topicPrice={200}
        onPayment={() => console.log('Payment completed')}
      />
    </div>
  );
}