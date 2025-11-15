
import { useState, useEffect } from 'react';

function AlbumList() {

  const [form, setForm] = useState('');
  return (
    <div>
      <h1>My Album Collection</h1>
      <form action="">
        <input type="text" placeholder='Album Title' />
        <input type="text" />
        <button>Add</button>
      </form>
    </div>
  );
}

export default AlbumList;
