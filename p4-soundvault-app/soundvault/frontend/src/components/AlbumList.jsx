import { useState, useEffect } from 'react';
import {
  fetchAlbums,
  addAlbum,
  updateAlbum,
  deleteAlbum,
} from '../api/albumAPI';

function AlbumList() {
  const [form, setForm] = useState({ title: '', artist: '' });
  const [albums, setAlbums] = useState([]);

  useEffect(() => {
    fetchAlbums().then(setAlbums);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newAlbum = await addAlbum(form);
    setAlbums([...albums, newAlbum]);
    setForm({ title: '', artist: '' });
  };

  //  EDIT
  const handleEdit = async (_id, currentTitle, currentArtist) => {
    const newTitle = prompt('New album title:', currentTitle);
    const newArtist = prompt('New artist:', currentArtist);

    if (!newTitle || !newArtist) return; // cancel if no entry

    try {
      const updatedAlbum = await updateAlbum(_id, {
        title: newTitle,
        artist: newArtist,
      });

      setAlbums(
        albums.map((album) => (album._id === _id ? updatedAlbum : album))
      );
    } catch (error) {
      console.error(error);
      alert('Failed to update album');
    }
  };

  // DELETE

  const handleDelete = async (_id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this album?'
    );
    if (!confirmed) return;

    try {
      await deleteAlbum(_id);

      setAlbums(albums.filter((album) => album._id !== _id));
    } catch (error) {
      console.error(error);
      alert('Failed to delete album');
    }
  };

  return (
    <div className='flex flex-col justify-center items-center max-h-screen my-10 gap-10'>
      <h1 className='text-5xl poppins-bold'>SoundVault - Music Album Collection</h1>
      <h3 className='text-md poppins-light'>A full-stack app where users can manage and browse a personal music collection (albums or records).</h3>
      <h2 className='text-3xl poppins-semibold'>My Album Collection</h2>
      <form onSubmit={handleSubmit} className='flex flex-col gap-5  justify-center items-center'>
        <input
          type="text"
          placeholder="Album Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className='w-80'
        />
        <input
          type="text"
          placeholder="Artist"
          value={form.artist}
          onChange={(e) => setForm({ ...form, artist: e.target.value })}
          required

          className='w-80'
        />
        <br />
        <button className='w-80'>Add</button>
      </form>

      <ul>
        {albums.map((album) => (
          <li key={album._id}>
            <strong>{album.title}</strong> - {album.artist}
            <button
              onClick={() => handleEdit(album._id, album.title, album.artist)}
            >
              Edit
            </button>
            <button onClick={() => handleDelete(album._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AlbumList;
