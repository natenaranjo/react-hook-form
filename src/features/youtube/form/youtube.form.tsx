import { useForm } from "react-hook-form";

const YoutubeForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div>
      <form className="flex flex-col gap-4">
        <div className="flex flex-row gap-2">
          <label htmlFor="username">Username:</label>
          <input type="text" name="username" id="username" />
        </div>
        <div className="flex flex-row gap-2">
          <label htmlFor="email">Email:</label>
          <input type="email" name="email" id="email" />
        </div>
        <div className="flex flex-row gap-2">
          <label htmlFor="channel">Channel:</label>
          <input type="text" name="channel" id="channel" />
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="w-1/2 rounded-2xl bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default YoutubeForm;
