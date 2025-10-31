import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { stripePromise } from '../services/stripeService';
import { xanoService } from '../services/xanoService';
import { playButtonSound } from './AudioManager';

const JOB_POSTING_FEE = 5000; // $50 in cents

const JobPostingForm = () => {
  const [jobData, setJobData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setJobData((prevState) => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setPaymentError(null);
    playButtonSound();

    if (!stripe || !elements) {
      setIsSubmitting(false);
      return;
    }

    try {
      const { clientSecret } = await xanoService.createPaymentIntent(JOB_POSTING_FEE);
      const cardElement = elements.getElement(CardElement);

      if (!cardElement) {
        throw new Error('Card element not found');
      }

      const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (paymentIntent.status === 'succeeded') {
        const newJob = await xanoService.createJob({
          ...jobData,
          applyCount: 0,
          paymentIntentId: paymentIntent.id,
        });
        console.log('Job posted:', newJob);
        navigate('/');
      } else {
        throw new Error('Payment failed');
      }
    } catch (error) {
      console.error('Error posting job:', error);
      setPaymentError(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Rest of the component remains the same
};

const PostJob: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-retro text-center mb-8 text-glow">Post a New Job</h1>
      <Elements stripe={stripePromise}>
        <JobPostingForm />
      </Elements>
    </div>
  );
};

export default PostJob;