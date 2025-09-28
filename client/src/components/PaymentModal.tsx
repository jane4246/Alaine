import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CreditCard, Lock, Shield, Clock } from "lucide-react";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  topicTitle: string;
  topicPrice: number;
  onPayment: () => void;
}

export function PaymentModal({
  isOpen,
  onClose,
  topicTitle,
  topicPrice,
  onPayment,
}: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    onPayment();
    setIsProcessing(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-payment">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Secure Payment
          </DialogTitle>
          <DialogDescription>
            Complete your purchase to access premium educational content
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Topic Details */}
          <div className="p-4 bg-card rounded-lg border">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold" data-testid="text-payment-topic">{topicTitle}</h3>
              <Badge variant="secondary">Premium</Badge>
            </div>
            <div className="text-sm text-muted-foreground mb-3">
              1 hour protected access to educational content
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Access Duration</span>
              <div className="flex items-center gap-1 text-sm">
                <Clock className="h-3 w-3" />
                60 minutes
              </div>
            </div>
          </div>

          <Separator />

          {/* Pricing */}
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Topic Access</span>
              <span>{topicPrice} KSh</span>
            </div>
            <div className="flex justify-between">
              <span>Processing Fee</span>
              <span>0 KSh</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span data-testid="text-total-price">{topicPrice} KSh</span>
            </div>
          </div>

          {/* Security Notice */}
          <div className="p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2 text-sm font-medium mb-1">
              <Shield className="h-4 w-4 text-primary" />
              Security Features
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Content protection prevents copying</li>
              <li>• Timed access expires automatically</li>
              <li>• Secure payment processing</li>
              <li>• User activity monitoring</li>
            </ul>
          </div>

          {/* Payment Actions */}
          <div className="space-y-2 pt-2">
            <Button 
              onClick={handlePayment}
              disabled={isProcessing}
              className="w-full"
              data-testid="button-confirm-payment"
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full mr-2" />
                  Processing Payment...
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 mr-2" />
                  Pay {topicPrice} KSh Securely
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              onClick={onClose}
              disabled={isProcessing}
              className="w-full"
              data-testid="button-cancel-payment"
            >
              Cancel
            </Button>
          </div>

          <div className="text-xs text-center text-muted-foreground">
            By proceeding, you agree to our terms of service and payment policy
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}