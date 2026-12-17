
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [uploadedImage, setUploadedImage] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setMessage("");
      setUploadedImage("");
    }
  };

  const handleUpload = async () => {
    if (!image) {
      setMessage("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post(
        "http://localhost:5004/api/upload",
        formData
      );

      setMessage(response.data.message);
      setUploadedImage(response.data.imageUrl);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Image upload failed!"
      );
    }
  };

  return (
    <div className="app">
      <div className="upload-card">
        <h1>Image Upload</h1>
        <p>Choose an image and upload it to the server.</p>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />

        {preview && (
          <div className="preview">
            <h3>Image Preview</h3>
            <img src={preview} alt="Selected preview" />
          </div>
        )}

        <button onClick={handleUpload}>
          Upload Image
        </button>

        {message && <p className="message">{message}</p>}

        {uploadedImage && (
          <div className="uploaded">
            <h3>Uploaded Successfully!</h3>
            <img src={uploadedImage} alt="Uploaded" />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
