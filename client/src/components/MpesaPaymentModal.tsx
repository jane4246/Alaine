import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Smartphone, Shield, Clock, CheckCircle } from "lucide-react";

interface MpesaPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  topicTitle: string;
  topicPrice: number;
  onPayment: (phoneNumber: string) => void;
}

export function MpesaPaymentModal({
  isOpen,
  onClose,
  topicTitle,
  topicPrice,
  onPayment,
}: MpesaPaymentModalProps) {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<"details" | "confirmation" | "processing">("details");

  const handleInitiatePayment = async () => {
    if (!phoneNumber || phoneNumber.length < 10) return;
    
    setStep("confirmation");
  };

  const handleConfirmPayment = async () => {
    setStep("processing");
    setIsProcessing(true);
    
    // Simulate M-Pesa payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    onPayment(phoneNumber);
    setIsProcessing(false);
    onClose();
    
    // Reset modal state
    setTimeout(() => {
      setStep("details");
      setPhoneNumber("");
    }, 1000);
  };

  const formatPhoneNumber = (value: string) => {
    // Remove non-digits and format for Kenya numbers
    const digits = value.replace(/\D/g, '');
    if (digits.startsWith('254')) {
      return digits;
    } else if (digits.startsWith('0')) {
      return '254' + digits.slice(1);
    } else if (digits.length <= 9) {
      return '254' + digits;
    }
    return digits;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-mpesa-payment">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Smartphone className="h-5 w-5 text-green-600" />
            M-Pesa Payment
          </DialogTitle>
          <DialogDescription>
            Complete your payment using M-Pesa mobile money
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

          {step === "details" && (
            <>
              {/* Phone Number Input */}
              <div className="space-y-2">
                <Label htmlFor="phone">M-Pesa Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="254712345678"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  data-testid="input-phone-number"
                />
                <p className="text-xs text-muted-foreground">
                  Enter your M-Pesa registered phone number (254 format)
                </p>
              </div>

              {/* Pricing */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Topic Access</span>
                  <span>{topicPrice} KSh</span>
                </div>
                <div className="flex justify-between">
                  <span>M-Pesa Fee</span>
                  <span>0 KSh</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span data-testid="text-total-price">{topicPrice} KSh</span>
                </div>
              </div>
            </>
          )}

          {step === "confirmation" && (
            <div className="space-y-4">
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  You will receive an M-Pesa prompt on <strong>{phoneNumber}</strong> to complete the payment of <strong>{topicPrice} KSh</strong>.
                </AlertDescription>
              </Alert>
              
              <div className="p-4 bg-muted/50 rounded-lg">
                <h4 className="font-medium mb-2">Payment Instructions:</h4>
                <ol className="text-sm text-muted-foreground space-y-1">
                  <li>1. Check your phone for M-Pesa prompt</li>
                  <li>2. Enter your M-Pesa PIN</li>
                  <li>3. Confirm the payment amount</li>
                  <li>4. Wait for confirmation SMS</li>
                </ol>
              </div>
            </div>
          )}

          {step === "processing" && (
            <div className="text-center py-8">
              <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <h3 className="font-medium mb-2">Processing Payment...</h3>
              <p className="text-sm text-muted-foreground">
                Please complete the M-Pesa transaction on your phone
              </p>
            </div>
          )}

          {/* Security Notice */}
          <div className="p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-2 text-sm font-medium mb-1">
              <Shield className="h-4 w-4 text-primary" />
              Security Features
            </div>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Secure M-Pesa integration</li>
              <li>• Content protection prevents copying</li>
              <li>• Timed access expires automatically</li>
              <li>• Payment verification system</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 pt-2">
            {step === "details" && (
              <>
                <Button 
                  onClick={handleInitiatePayment}
                  disabled={!phoneNumber || phoneNumber.length < 12}
                  className="w-full bg-green-600 hover:bg-green-700"
                  data-testid="button-initiate-payment"
                >
                  <Smartphone className="w-4 h-4 mr-2" />
                  Send M-Pesa Prompt
                </Button>
                <Button 
                  variant="outline" 
                  onClick={onClose}
                  className="w-full"
                  data-testid="button-cancel-payment"
                >
                  Cancel
                </Button>
              </>
            )}
            
            {step === "confirmation" && (
              <>
                <Button 
                  onClick={handleConfirmPayment}
                  className="w-full bg-green-600 hover:bg-green-700"
                  data-testid="button-confirm-payment"
                >
                  I've Completed Payment
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setStep("details")}
                  className="w-full"
                  data-testid="button-back"
                >
                  Back
                </Button>
              </>
            )}
          </div>

          <div className="text-xs text-center text-muted-foreground">
            Powered by M-Pesa • Secure mobile payments
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}