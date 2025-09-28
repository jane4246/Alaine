import { useState } from 'react';
import { MpesaPaymentModal } from '../MpesaPaymentModal';
import { Button } from '@/components/ui/button';

export default function MpesaPaymentModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setIsOpen(true)} className="bg-green-600 hover:bg-green-700">
        Open M-Pesa Payment
      </Button>
      
      <MpesaPaymentModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        topicTitle="Advanced Mathematics"
        topicPrice={200}
        onPayment={(phone) => console.log('M-Pesa payment initiated for:', phone)}
      />
    </div>
  );
}