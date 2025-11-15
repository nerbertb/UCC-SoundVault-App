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
    <div className="flex flex-col justify-center items-center h-full gap-10 text-white">
      <h1 className="text-5xl poppins-bold text-center text-[#FFCB71]">
        SoundVault - Music Album Collection
      </h1>
      <div className='flex flex-row items-center justify-center gap-10'>
      <h3 className="text-md poppins-light text-center">
        A full-stack app where users can manage <br />and browse a personal music
        collection (albums or records).
      </h3>
      <img src="../public/headset.jpg" alt="" className='size-80 rounded hover:-translate-y-1 hover:scale-110 transition delay-150 duration-300 ease-in-out'/>
      </div>
      <h2 className="text-3xl poppins-semibold text-[#FFCB71]">
        My Album Collection
      </h2>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5  justify-center items-center"
      >
        <input
          type="text"
          placeholder="Album Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="w-80 bg-white text-gray-600 rounded"
        />
        <input
          type="text"
          placeholder="Artist"
          value={form.artist}
          onChange={(e) => setForm({ ...form, artist: e.target.value })}
          required
          className="w-80 bg-white text-gray-600 rounded"
        />
        <button className="w-80 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded">
          Add
        </button>
      </form>

      <ul className="flex flex-col justify-center items-stretch gap-2">
        {albums.map((album) => (
          <li key={album._id} className="flex flex-row gap-10 justify-between">
            <strong>{album.title}</strong> - {album.artist}
            <div className='flex gap-2'>
              <button
                onClick={() => handleEdit(album._id, album.title, album.artist)}
                className=" bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(album._id)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AlbumList;
