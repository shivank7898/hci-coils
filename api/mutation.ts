import { apiRequest } from '@/helper/apiHelper';
import { CONTACT_ENDPOINT } from './endpoints';


interface ApiResponse <T> {
    data: T;
}

export const submitContactForm = async (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
    phone?: string;
  }) => {
    const response = await apiRequest< {
      success: boolean;
      message: string;
      contact_id: number;
      errors?: string[];
    }>({
      url: `${CONTACT_ENDPOINT}?action=submit`,
      method: 'POST',
      payload,
    });
  
    return response;
  };