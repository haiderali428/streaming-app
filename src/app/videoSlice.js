import { createSlice } from '@reduxjs/toolkit';

const savedVideos = JSON.parse(localStorage.getItem('videos')) || [];

const videoSlice = createSlice({
  name: 'videos',
  initialState: { videos: savedVideos },
  reducers: {
    uploadVideo: (state, action) => {
      const v = action.payload;
      const videoWithUploader = {
        ...v,
        // Keep both name + email for display + reliable ownership
        uploadedBy: v.uploadedBy ?? v.uploader ?? 'Anonymous',
        uploadedByEmail: v.uploadedByEmail ?? v.uploaderEmail ?? v.email ?? null,
      };
      state.videos.push(videoWithUploader);
      localStorage.setItem('videos', JSON.stringify(state.videos));
    },

    deleteVideo: (state, action) => {
      const updatedVideos = state.videos.filter((v) => v.id !== action.payload);
      state.videos = updatedVideos;
      localStorage.setItem('videos', JSON.stringify(updatedVideos));
    },

    // 🔥 Bulk delete by uploader
    deleteVideosByUploader: (state, action) => {
      const { email, name } = action.payload || {};
      const updatedVideos = state.videos.filter((v) => {
        // Prefer email (stable). Fall back to name for older records.
        const emailMatch = email ? v.uploadedByEmail === email : false;
        const nameMatch = name ? (v.uploadedBy === name || v.uploader === name) : false;
        return !(emailMatch || (!v.uploadedByEmail && nameMatch));
      });
      state.videos = updatedVideos;
      localStorage.setItem('videos', JSON.stringify(updatedVideos));
    },
  },
});

export const { uploadVideo, deleteVideo, deleteVideosByUploader } = videoSlice.actions;
export default videoSlice.reducer;
