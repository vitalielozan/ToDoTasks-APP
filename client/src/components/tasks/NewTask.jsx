import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import TaskForm from './TaskForm';
import { useTasksContext } from '../../hooks/useTasksContext.js';
import { useFilterTasks } from '../../hooks/useFilterTasks.js';

function NewTask() {
  const [show, setShow] = useState(false);
  const { setActiveFilter } = useFilterTasks();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleClose = () => !isSubmitting && setShow(false);

  const handleShow = () => setShow(true);

  const { onNewTaskAdd } = useTasksContext();

  const handleNewTask = async (newTask) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const saved = await onNewTaskAdd(newTask);
    setIsSubmitting(false);
    if (saved) {
      setActiveFilter('all');
      setShow(false);
    }
  };

  return (
    <>
      <Button className='new-task' onClick={handleShow}>
        <span aria-hidden='true'>+</span> New Task
      </Button>
      <Modal
        show={show}
        onHide={handleClose}
        centered
        className='create-task-modal'
        aria-labelledby='create-task-title'
      >
        <Modal.Header closeButton={!isSubmitting}>
          <Modal.Title id='create-task-title'>Create Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <TaskForm onSave={handleNewTask} isSubmitting={isSubmitting} />
        </Modal.Body>
      </Modal>
    </>
  );
}

export default NewTask;
