import React, { useRef, useState } from "react";

const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);
  const timeRef = useRef({});
  const showToast = (message, type) => {
    const id = new Date().getTime();
    const newToast = [...toasts, { id, message, type }];
    setToasts(newToast);
    timeRef.current[id] = setTimeout(() => closeToast(id), 4000);
  };

  const closeToast = (id) => {
    clearTimeout(timeRef.current[id]);
    delete timeRef.current[id];
    setToasts((toasts) => {
      return toasts.filter((toast) => toast.id !== id);
    });
  };

  return (
    <div className="container">
      <div className="toast-container">
        {toasts.map((toast) => (
          <div className={`toast ${toast.type}`} key={toast.id}>
            <p>{toast.message}</p>
            <span onClick={() => closeToast(toast.id)}>&times;</span>
          </div>
        ))}
      </div>

      <div className="button-container">
        <button
          className="success"
          onClick={() => showToast("This is Success Message", "success")}
        >
          Success
        </button>
        <button
          className="warning"
          onClick={() => showToast("This is Warning Message", "warning")}
        >
          Warning
        </button>
        <button
          className="info"
          onClick={() => showToast("This is Info Message", "info")}
        >
          Info
        </button>
        <button
          className="danger"
          onClick={() => showToast("This is Danger Message", "danger")}
        >
          Danger
        </button>
      </div>
    </div>
  );
};

export default ToastContainer;
