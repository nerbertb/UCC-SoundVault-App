
import { useState, useEffect } from 'react';
import { fetchAlbums, addAlbum} from '../api/albumAPI';

function AlbumList() {

  const [form, setForm] = useState({title: "", artist: ""});
  const [album, setAlbums] = useState([])


  return (
    <div>
      <h1>My Album Collection</h1>
      <form onSubmit={}>
        <input type="text" placeholder='Album Title' value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required/>
        <input type="text" placeholder='Artist' value={form.artist} onChange={(e) => setForm({...form, artist: e.target.value})} required/>
        <button>Add</button>
      </form>
    </div>
  );
}

export default AlbumList;
