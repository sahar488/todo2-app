import { useState } from "react";
import Modal from "react-modal";
import { useDispatch } from "react-redux";
import { editTask } from "../redux/actions";

const EditTask = ({ id, description }) => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [newDesc, setNew] = useState(description);

  const dispatch = useDispatch();

  const toggleModal = () => setIsOpen(!modalIsOpen);

  const handleEdit = (e) => {
    e.preventDefault();
    dispatch(editTask(id, newDesc));
    toggleModal();
  };

  return (
    <>
      <button onClick={toggleModal}>Edit</button>
      <Modal isOpen={modalIsOpen} onRequestClose={toggleModal}>
        <button onClick={toggleModal}>Close</button>
        <form>
          <input
            type="text"
            placeholder="Type a task here"
            value={newDesc}
            onChange={(e) => setNew(e.target.value)}
          />
          <button type="button" onClick={handleEdit}>
            Save
          </button>
        </form>
      </Modal>
    </>
  );
};

export default EditTask;