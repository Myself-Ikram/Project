import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { hosturl } from '../constants/constant';

const Banners = () => {
  const [banners, setBanners] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newBannerType, setNewBannerType] = useState('');
  const [newImages, setNewImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const fileInputRef = useRef(null);
  const token = localStorage.getItem('token');

const fetchBanners = async () => {
  try {
    const res = await axios.get(`${hosturl}/banners`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setBanners(res.data);
  } catch (err) {
    console.error('Failed to fetch banners:', err);
  }
};

  useEffect(() => {
    fetchBanners();
  }, []);

  const handleCreateBanner = async (e) => {
    e.preventDefault();

    if (!newBannerType || newImages.length === 0) {
      alert('Please enter banner type and images');
      return;
    }

    const formData = new FormData();
    formData.append('bannerType', newBannerType);
    newImages.forEach((img) => formData.append('image', img));

    try {
      await axios.post(`${hosturl}/banners`, formData, {
        headers: { 'Content-Type': 'multipart/form-data',
          authorization: `Bearer ${token}`
         },
      });
      fetchBanners();
      setShowCreateForm(false);
      setNewBannerType('');
      setNewImages([]);
      setImagePreviews([]);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err) {
      console.error('Failed to create banner:', err);
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(files);
    setImagePreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const handleUpdateBanner = async (bannerId, filesToAdd, urlsToRemove) => {
    const formData = new FormData();
    filesToAdd.forEach((img) => formData.append('image', img));
    formData.append('removeImages', JSON.stringify(urlsToRemove));

    try {
      await axios.put(`${hosturl}/banners/${bannerId}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' ,
        authorization: `Bearer ${token}`,
        }
      });
      fetchBanners();
    } catch (err) {
      console.error('Failed to update banner:', err);
    }
  };

  return (
    <div className="p-6">
      {/* Top Create Button */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">Banners</h1>
        <button
          className="btn btn-success"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          {showCreateForm ? 'Cancel' : '+ Create Banner'}
        </button>
      </div>

      {/* Create Form Section */}
      {showCreateForm && (
        <form onSubmit={handleCreateBanner} className="mb-8 p-4 border rounded">
          <h2 className="text-lg font-bold mb-2">Create New Banner</h2>
          <input
            type="text"
            className="input input-bordered w-full max-w-xs mb-4"
            placeholder="Enter banner type"
            value={newBannerType}
            onChange={(e) => setNewBannerType(e.target.value)}
            required
          />
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            ref={fileInputRef}
            className="file-input file-input-bordered w-full max-w-xs mb-4"
          />
          {imagePreviews.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
              {imagePreviews.map((src, i) => (
                <div key={i} className="relative">
                  <img src={src} className="w-full h-48 object-cover rounded" alt="preview" />
                </div>
              ))}
            </div>
          )}
          {/* <button type="submit" className="btn btn-primary">
            Create Banner
          </button> */}
        </form>
      )}

      {/* Existing Banners Section-wise */}
      {banners.map((banner) => (
        <BannerSection key={banner._id} banner={banner} onUpdate={handleUpdateBanner} />
      ))}
    </div>
  );
};

const BannerSection = ({ banner, onUpdate }) => {
  const [selectedToRemove, setSelectedToRemove] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [preview, setPreview] = useState([]);

  const fileRef = useRef(null);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(files);
    setPreview(files.map((f) => URL.createObjectURL(f)));
  };

  const toggleImage = (url) => {
    setSelectedToRemove((prev) =>
      prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url]
    );
  };

  const handleUpdate = () => {
    onUpdate(banner._id, newImages, selectedToRemove);
    setSelectedToRemove([]);
    setNewImages([]);
    setPreview([]);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-2">Banner Type: {banner.bannerType}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
        {banner.images.map((img, i) => (
          <div key={i} className="relative bg-neutral-content border p-2 rounded">
            <img
              src={`${hosturl}${img.url}`}
              className="w-full h-40 object-cover rounded"
              alt=""
            />
            <label className="flex items-center mt-2 space-x-2">
              <input
                type="checkbox"
                checked={selectedToRemove.includes(img.url)}
                onChange={() => toggleImage(img.url)}
                className="checkbox"
              />
              <span className="text-sm">Remove</span>
            </label>
          </div>
        ))}
      </div>

      <input
        type="file"
        multiple
        onChange={handleFileChange}
        ref={fileRef}
        className="file-input file-input-bordered w-full max-w-xs mb-4"
      />
      {preview.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          {preview.map((src, i) => (
            <img key={i} src={src} className="w-full h-40 object-cover rounded" alt="preview" />
          ))}
        </div>
      )}

      <button className="btn btn-primary ml-5 mb-5" onClick={handleUpdate}>
        Update {banner.bannerType}
      </button>
    </div>
  );
};

export default Banners;
