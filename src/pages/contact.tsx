import { useRef, useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState<IContactForm>({
    name: '',
    email: '',
    message: '',
  });

  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const handleSubmit = () => {
    console.log(formData);
    setFormData({
      name: '',
      email: '',
      message: '',
    });
  };

  const updateFormData = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (e.target.name === 'message' && textAreaRef.current) {
      textAreaRef.current.style.height = 'auto';
      textAreaRef.current.style.height = textAreaRef.current.scrollHeight + 'px';
    }
  };
  return (
    <div className="font-roboto h-full flex flex-col items-center bg-primary bg-transparent">
      <h1 className="font-heading text-4xl font-bold mb-7">Formulaire de contact</h1>
      <form action={handleSubmit} className="flex flex-col gap-2 p-4 text-gray-50 items-center">
        <label htmlFor="name" className="font-heading text-gray-50 text-xl">
          Nom
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={updateFormData}
          className="bg-white sm:w-[300px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <label htmlFor="email" className="font-heading text-gray-50 text-xl">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={updateFormData}
          className="bg-white sm:w-[300px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left"
        />

        <label htmlFor="message" className="font-heading text-gray-50 text-xl">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          ref={textAreaRef}
          value={formData.message}
          onChange={updateFormData}
          className="bg-white sm:w-[800px] placeholder:text-white text-black border-2 border-transparent rounded-md p-2 mb-7 hover:border-accent hover:border-2 text-left overflow-y-auto"
        ></textarea>

        <button
          type="submit"
          className="bg-secondary border-2 border-transparent rounded-md hover:scale-110 p-2 w-30 self-center mt-7 hover:border-accent hover:border-2 hover:cursor-pointer"
        >
          Envoyer
        </button>
      </form>
    </div>
  );
}

interface IContactForm {
  name: string;
  email: string;
  message: string;
}
