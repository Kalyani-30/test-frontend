// guestApi.ts

export interface Appguest {
  name: string;
  contactNumber?: string;
  email?: string;
}

// ✅ Fetch all guests from the backend
export const fetchGuests = async (): Promise<Appguest[]> => {
    console.log()
  const response = await fetch('http://localhost:8090/api/addguest/all');
  console.log(response)
  if (!response.ok) {
    throw new Error('Failed to fetch guests');
    console.log(response)
  }
  return response.json();
};

// ✅ Submit multiple guests to the backend
export const submitGuests = async (guests: Appguest[]): Promise<void> => {
  const response = await fetch('http://localhost:8090/api/addguest/add-multiple', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(guests),
  });

  if (!response.ok) {
    throw new Error('Failed to submit guests');
  }
};