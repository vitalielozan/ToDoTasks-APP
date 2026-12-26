import React, { useState } from 'react';
import { Stack, Button, Modal, Spinner } from 'react-bootstrap';
import { useTasksContext } from '../../hooks/useTasksContext.js';

import TaskForm from './TaskForm.jsx';

function TaskActions({ id, taskName, dueDate, status, taskDetails, overdue }) {
  const { deleteTaskById, editTaskById } = useTasksContext();
  const parsedDate =
    dueDate instanceof Date
      ? dueDate.toISOString().split('T')[0]
      : new Date(dueDate).toISOString().split('T')[0];

  const [showModal, setShowModal] = useState(false);
  const [busy, setBusy] = useState(false);

  const handleDelete = async () => {
    if (busy) return;
    if (window.confirm('Are you sure to delete this task?')) {
      setBusy(true);
      await deleteTaskById(id);
      setBusy(false);
    }
  };

  const handleSave = async (data) => {
    if (busy) return;
    setBusy(true);
    const saved = await editTaskById(id, data);
    setBusy(false);
    if (saved) setShowModal(false);
  };

  return (
    <>
      <Stack gap={3} direction='horizontal' className='justify-content-between'>
        <small className={overdue ? 'late' : ''}>{overdue ? 'Overdue' : 'Due'} <time dateTime={parsedDate}>{parsedDate}</time></small>
        {status === 'completed' ? (
          <Button disabled={busy} onClick={handleDelete} variant='link' className='text-danger-emphasis' aria-label='Delete Task' title='Delete Task'>
            {busy ? <Spinner size="sm" /> : <svg aria-hidden='true' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
              <path d='M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7' />
            </svg>}
          </Button>
        ) : (
          <Button disabled={busy} onClick={() => setShowModal(true)} variant='link' className='text-body' aria-label='Edit Task' title='Edit Task'>
            <svg aria-hidden='true' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
              <path d='M12 4H4v16h16v-8M9 15l1-4 9-9 3 3-9 9z' />
            </svg>
          </Button>
        )}
      </Stack>

      <Modal centered className='create-task-modal' show={showModal} onHide={() => !busy && setShowModal(false)}>
        <Modal.Header closeButton={!busy}>
          <Modal.Title>Edit Task Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <TaskForm
            initial={{ taskName, taskDetails, dueDate: parsedDate, status }}
            onSave={handleSave}
            isSubmitting={busy}
            onCancel={() => setShowModal(false)}
          />
        </Modal.Body>
      </Modal>
    </>
  );
}

export default TaskActions;
