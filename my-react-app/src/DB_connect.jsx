import React, { useState } from "react";

function DB_connect() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState({
    type: '',
    msg: ''
  });

  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState('');

  const handleInputdata = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({
      type: '',
      msg: ''
    });

    try {
      // Connect to the local Express/MongoDB backend API endpoint
      const response = await fetch('http://127.0.0.1:5000/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      if (response.ok) {
        setStatus({ type: "success", msg: "Message sent successfully! ✨" });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: "error", msg: "Submission failed." });
      }
    } catch (error) {
      setStatus({ type: 'error', msg: 'Something went wrong. Please check your network connection.' });
    } finally {
      setLoading(false);
    }
  };

  // Stylings
  const containerStyle = {
    maxWidth: "480px",
    margin: "40px auto",
    padding: "40px 30px",
    borderRadius: "24px",
    background: "linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%)",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px rgba(99, 102, 241, 0.15)",
    border: "1px solid rgba(99, 102, 241, 0.2)",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    color: "#f8fafc",
    position: "relative",
    overflow: "hidden",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "800",
    textAlign: "center",
    margin: "0 0 8px 0",
    background: "linear-gradient(to right, #818cf8, #c084fc)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    letterSpacing: "-0.5px",
  };

  const subtitleStyle = {
    fontSize: "14px",
    color: "#94a3b8",
    textAlign: "center",
    margin: "0 0 32px 0",
    fontWeight: "400",
  };

  const formGroupStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "20px",
  };

  const labelStyle = {
    fontSize: "13px",
    fontWeight: "600",
    color: "#a5b4fc",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  };

  const getInputStyle = (fieldName) => ({
    padding: "14px 16px",
    borderRadius: "12px",
    backgroundColor: "rgba(15, 23, 42, 0.6)",
    border: focusedField === fieldName 
      ? "2px solid #818cf8" 
      : "2px solid rgba(99, 102, 241, 0.1)",
    boxShadow: focusedField === fieldName 
      ? "0 0 15px rgba(99, 102, 241, 0.3)" 
      : "none",
    color: "#ffffff",
    fontSize: "15px",
    outline: "none",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    fontFamily: "inherit",
  });

  const getTextAreaStyle = (fieldName) => ({
    ...getInputStyle(fieldName),
    resize: "vertical",
    minHeight: "100px",
  });

  const buttonStyle = {
    padding: "16px",
    background: loading 
      ? "#475569" 
      : "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
    color: "#ffffff",
    border: "none",
    borderRadius: "14px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: loading ? "not-allowed" : "pointer",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    boxShadow: loading ? "none" : "0 10px 20px -10px rgba(99, 102, 241, 0.5)",
    marginTop: "10px",
  };

  const alertStyle = {
    marginTop: "24px",
    padding: "14px 18px",
    borderRadius: "12px",
    fontSize: "14px",
    fontWeight: "500",
    textAlign: "center",
    backgroundColor: status.type === "success" ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)",
    color: status.type === "success" ? "#34d399" : "#f87171",
    border: `1px solid ${status.type === "success" ? "rgba(52, 211, 153, 0.2)" : "rgba(248, 113, 113, 0.2)"}`,
    backdropFilter: "blur(4px)",
  };

  return (
    <div style={containerStyle}>
      {/* Decorative gradient blur background blobs */}
      <div style={{
        position: "absolute",
        top: "-50px",
        left: "-50px",
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        background: "rgba(99, 102, 241, 0.15)",
        filter: "blur(50px)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        bottom: "-50px",
        right: "-50px",
        width: "150px",
        height: "150px",
        borderRadius: "50%",
        background: "rgba(168, 85, 247, 0.15)",
        filter: "blur(50px)",
        pointerEvents: "none",
      }} />

      <h1 style={titleStyle}>Send Message</h1>
      <p style={subtitleStyle}>Connect with our database instantly</p>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        <div style={formGroupStyle}>
          <label style={labelStyle}>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleInputdata}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField('')}
            required
            style={getInputStyle('name')}
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleInputdata}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField('')}
            required
            style={getInputStyle('email')}
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Message</label>
          <textarea
            name="message"
            placeholder="Tell us what's on your mind..."
            value={formData.message}
            onChange={handleInputdata}
            onFocus={() => setFocusedField('message')}
            onBlur={() => setFocusedField('')}
            required
            style={getTextAreaStyle('message')}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={buttonStyle}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 15px 25px -5px rgba(99, 102, 241, 0.6)";
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 10px 20px -10px rgba(99, 102, 241, 0.5)";
            }
          }}
        >
          {loading ? "Sending..." : "Submit Message"}
        </button>
      </form>

      {status.msg && (
        <div style={alertStyle}>
          {status.msg}
        </div>
      )}
    </div>
  );
}

export default DB_connect;
