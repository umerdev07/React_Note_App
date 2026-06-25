import React, { useState } from 'react';
import notesImg from './assets/notes.png';
import { X } from 'lucide-react'

const App = () => {
  const [noteTitle, setnoteTitle] = useState('');
  const [noteDetails, setnoteDetails] = useState('');
  const [task, settask] = useState([]);

  const foamHandling = (e) => {
    e.preventDefault();

    if (noteTitle === '' || noteDetails === '') {
      alert('Fill all fields');
      return;
    }

    settask([...task, { noteTitle, noteDetails }]);

    setnoteTitle('');
    setnoteDetails('');
  };

  const deleteNote = (idx) => {
      const copyTask = [...task];
      copyTask.splice(idx, 1);

      settask(copyTask);
  }

  return (
    <div className="h-screen w-full bg-gray-900 lg:flex">

      {/* Left Side Form */}
      <form
        className="p-10 lg:w-1/2"
        onSubmit={foamHandling}
      >
        <h1 className="mb-5 text-white text-4xl font-semibold">
          Add Notes
        </h1>

        <div className="flex flex-col gap-4 bg-gray-800 rounded-lg p-5">
          <input
            type="text"
            placeholder="Enter notes heading"
            value={noteTitle}
            onChange={(e) => setnoteTitle(e.target.value)}
            className="font-medium px-5 py-2 border-2 border-gray-500 outline-none rounded text-white w-full"
          />

          <textarea
            placeholder="Write Details"
            value={noteDetails}
            onChange={(e) => setnoteDetails(e.target.value)}
            className="font-medium h-32 p-2 border-2 border-gray-500 rounded outline-none text-white w-full resize-none"
          />

          <button className="bg-white hover:bg-blue-700 hover:text-white transition text-black px-5 py-2 rounded w-full">
            Add Note
          </button>
        </div>
      </form>

      {/* Right Side Notes */}
      <div className="lg:w-1/2 lg:border-l-2 text-white h-[90%] overflow-y-auto p-10 ">
        <h1 className="mb-5 text-white text-4xl font-semibold">
          Recent Notes
        </h1>

        <div className="grid lg:grid-cols-3 gap-5">
          {task.map((elem, idx) => {
            return (
              <div
                key={idx}
                className="h-52 w-40 p-4 relative rounded-2xl bg-no-repeat bg-cover bg-center"
                style={{ backgroundImage: `url(${notesImg})`, overflow: 'hidden' }}
              >
                <h2 className='absolute top-5  right-5 text-white bg-red-500 p-1 rounded-full text-xs cursor-pointer'>
                  <X onClick={() => {
                    deleteNote(idx)
                  }} /> 
                  </h2>
                  <br />
                <h3 className="text-black font-bold leading-tight px-5 overflow-hidden">
                  {elem.noteTitle}
                </h3>

                <p className="text-gray-600 text-sm mt-2 overflow-hidden px-5">
                  {elem.noteDetails}
                </p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default App;