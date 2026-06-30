function Child({ message, updateMessage }) {

  const changeMessage = () => {
    updateMessage("State berhasil diubah dari Child Component");
  };

  return (
    <div className="card">

      <h3>Child Component</h3>

      <p>{message}</p>

      <button onClick={changeMessage}>
        Ubah State
      </button>

    </div>
  );
}

export default Child;