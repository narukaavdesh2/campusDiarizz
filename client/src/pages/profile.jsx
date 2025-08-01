import { useSelector, useDispatch } from "react-redux";
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  deleteUserFailure,
  deleteUserStart,
  deleteUserSuccess,
  signOutUserStart,
} from "../redux/user/userSlice";
import { Link } from "react-router-dom";

export default function Profile() {
  const fileRef = useRef(null);
  const { currentUser, loading, error } = useSelector((state) => state.user);
  const [file, setFile] = useState(undefined);
  const [filePerc, setFilePerc] = useState(0);
  const [fileUploadError, setFileUploadError] = useState(false);
  const [formData, setFormData] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [posts, setPosts] = useState([]);
  const [newPostContent, setNewPostContent] = useState("");
  const [showPostsError, setShowPostsError] = useState(false);
  const [newPostCategory, setNewPostCategory] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentUser) {
      navigate("/signin");
    }
  }, [currentUser, navigate]);

  const dispatch = useDispatch();

  useEffect(() => {
    if (file) handleFileUpload(file);
  }, [file]);

  const handleFileUpload = (file) => {
    const storage = getStorage(app);
    const fileName = new Date().getTime() + file.name;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snapshot) => {
        const progress =
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setFilePerc(Math.round(progress));
      },
      (error) => {
        setFileUploadError(true);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) =>
          setFormData((prev) => ({ ...prev, avatar: downloadURL }))
        );
      }
    );
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(updateUserStart());
      const res = await fetch(`https://campusdiarizz-2.onrender.com/api/user/update/${currentUser._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: 'include',
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(updateUserFailure(data.message));
        return;
      }
      dispatch(updateUserSuccess(data));
      setUpdateSuccess(true);
    } catch (error) {
      dispatch(updateUserFailure(error.message));
    }
  };

  const handleSignOut = async () => {
    try {
      dispatch(signOutUserStart());
      const res = await fetch("/api/auth/signout");
      const data = await res.json();
      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }
      dispatch(deleteUserSuccess(data));
      navigate("/"); // <-- redirect to home page
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  const handleDeleteUser = async () => {
    try {
      dispatch(deleteUserStart());
      const res = await fetch(`https://campusdiarizz-2.onrender.com/api/user/delete/${currentUser._id}`, {
        method: "DELETE",
        credentials: 'include',
      });
      const data = await res.json();

      if (data.success === false) {
        dispatch(deleteUserFailure(data.message));
        return;
      }

      dispatch(deleteUserSuccess());
      navigate("/"); // 👈 redirect after successful deletion
    } catch (error) {
      dispatch(deleteUserFailure(error.message));
    }
  };

  const handleFetchPosts = async () => {
    try {
      setShowPostsError(false);
      const res = await fetch(`https://campusdiarizz-2.onrender.com/api/post/user/${currentUser._id}`);
      const data = await res.json();
      if (data.success === false) {
        setShowPostsError(true);
        return;
      }
      setPosts(data);
    } catch (error) {
      setShowPostsError(true);
    }
  };

  const handleAddPost = async () => {
    try {
      if (!newPostContent.trim() || !newPostCategory) return;
      
      const res = await fetch(`https://campusdiarizz-2.onrender.com/api/post/create/${currentUser._id}`, {
        method: "POST",
        credentials: 'include',
        headers:{
           "Content-Type": "application/json" 
           
          },
          
        body: JSON.stringify({
          description: newPostContent,
          category: newPostCategory,
        }),
      });
      const data = await res.json();
      if (data.success === false) {
        console.log(data.message);
        return;
      }
      setPosts((prev) => [...prev, data]);
      setNewPostContent("");
      setNewPostCategory(""); // reset category dropdown
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      const res = await fetch(`https://campusdiarizz-2.onrender.com/api/post/delete/${postId}`, {
        method: "DELETE",
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success === false) {
        console.log(data.message);
        return;
      }
      setPosts((prev) => prev.filter((post) => post._id !== postId));
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="p-3 max-w-lg mx-auto">
      <h1 className="text-3xl font-semibold text-center my-7">Profile</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          onChange={(e) => setFile(e.target.files[0])}
          type="file"
          ref={fileRef}
          hidden
          accept="image/*"
        />
        {currentUser && (
          <img
            onClick={() => fileRef.current.click()}
            src={
              formData.avatar ||
              currentUser.avatar ||
              "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
            }
            alt="profile"
            className="rounded-full h-24 w-24 object-cover cursor-pointer self-center mt-2"
          />
        )}

        <p className="text-sm self-center">
          {fileUploadError ? (
            <span className="text-red-700">Error uploading image</span>
          ) : filePerc > 0 && filePerc < 100 ? (
            <span className="text-slate-700">{`Uploading ${filePerc}%`}</span>
          ) : filePerc === 100 ? (
            <span className="text-green-700">Image successfully uploaded!</span>
          ) : (
            ""
          )}
        </p>
        <input
          type="text"
          placeholder="username"
          defaultValue={currentUser.username}
          id="username"
          className="border p-3 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="email"
          placeholder="email"
          id="email"
          defaultValue={currentUser.email}
          className="border p-3 rounded-lg"
          onChange={handleChange}
        />
        <input
          type="password"
          placeholder="password"
          onChange={handleChange}
          id="password"
          className="border p-3 rounded-lg"
        />
        <button
          disabled={loading}
          className="bg-slate-700 text-white rounded-lg p-3 uppercase hover:opacity-95 disabled:opacity-80"
        >
          {loading ? "Loading..." : "Update"}
        </button>
      </form>
      <div className="flex justify-between mt-5">
        <span
          onClick={handleDeleteUser}
          className="text-red-700 cursor-pointer"
        >
          Delete account
        </span>
        <span onClick={handleSignOut} className="text-red-700 cursor-pointer">
          Sign out
        </span>
      </div>
      <p className="text-red-700 mt-5">{error ? error : ""}</p>
      <p className="text-green-700 mt-5">
        {updateSuccess ? "Profile updated successfully!" : ""}
      </p>

      <button
        onClick={handleFetchPosts}
        className="text-green-700 w-full mt-4 border p-2 rounded hover:bg-green-100"
      >
        Show My Posts
      </button>
      <p className="text-red-700 mt-5">
        {showPostsError ? "Error showing posts" : ""}
      </p>

      <div className="mt-5 border p-3 rounded-lg">
        <select
          value={newPostCategory}
          onChange={(e) => setNewPostCategory(e.target.value)}
          className="w-full border p-3 rounded-lg mb-3"
        >
          <option value="">Select Category</option>
          <option value="career advice">Career Advice</option>
          <option value="industry insight">Industry Insight</option>
          <option value="networking">Networking</option>
          <option value="mentorship">Mentorship</option>
          <option value="general">General</option>
        </select>

        <textarea
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          placeholder={`• Company name\n• How you prepared for it\n• Any playlist, instructor, or course you followed\n• How you performed in the interview\n• How you cleared it\n• Your schedule during interview preparation\n• What you did just before the interview\n• Suggestions for your juniors about best technologies\n• How to enjoy college life too`}
          className="w-full border p-3 rounded-lg mb-3"
          rows={8}
        />

        <button
          onClick={handleAddPost}
          className="bg-blue-600 text-white p-3 rounded-lg w-full hover:opacity-90"
        >
          Add New Post
        </button>
      </div>

      {Array.isArray(posts) && posts.length > 0 && (
        <div className="flex flex-col gap-4 mt-5">
          <h2 className="text-center text-2xl font-semibold">Your Posts</h2>
          {posts.map((post) => (
            <div
              key={post._id}
              className="border rounded-lg p-3 flex flex-col gap-2"
            >
              <p className="text-sm text-gray-500 font-semibold">
                Category: {post.category}
              </p>
              <p className="whitespace-pre-line">{post.description}</p>
              <button
                onClick={() => handleDeletePost(post._id)}
                className="text-red-700 hover:underline self-start"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
