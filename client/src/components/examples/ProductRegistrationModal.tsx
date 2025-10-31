import { useState } from 'react';
import ProductRegistrationModal from '../ProductRegistrationModal';
import { Button } from '@/components/ui/button';

export default function ProductRegistrationModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <ProductRegistrationModal open={open} onOpenChange={setOpen} />
    </div>
  );
}
