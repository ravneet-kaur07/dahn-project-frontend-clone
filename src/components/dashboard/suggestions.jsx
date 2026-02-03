export default function Suggestions() {
  return (
    <>
      <h1 className="text-3xl font-bold mb-6 text-black text-center">Suggestions</h1>
      <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-md">

      <form className="space-y-5">
        <div>
          <label htmlFor="subject" className="block font-medium mb-1">
            Subject
          </label>
          <input type="text" name="subject" id="subject" placeholder="Enter Subject" className="w-full border border-gray-300 rounded-md h-10 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"/>
        </div>

        <div>
          <label htmlFor="content" className="block font-medium mb-1">
            Content
          </label>
          <textarea name="content" id="content" rows={6} placeholder="Enter your suggestions" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"/>
        </div>

        <div>
          <label htmlFor="file" className="block font-medium mb-1">
            Attachments
          </label>
          <input type="file" name="file" id="file" className="w-full text-gray-700 border border-gray-300 rounded-md px-3 py-2"/>
        </div>

        <div>
          <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors">
            Submit
          </button>
        </div>
      </form>
    </div>
  </>
  );
}
