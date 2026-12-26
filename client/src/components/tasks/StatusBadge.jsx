import { labels } from '../../utils/functions.js';
import React, { useState } from 'react';
import { Form, Modal, Button, Spinner } from 'react-bootstrap';
import { useTasksContext } from '../../hooks/useTasksContext.js';

function StatusBadge({ id, status }) {
  const [show, setShow] = useState(false);
  const { onStatusChange } = useTasksContext();

  const [saving, setSaving] = useState(false);

  const handleStatusChange = async (event) => {
    if (saving) return;
    setSaving(true);
    const saved = await onStatusChange(id, event.target.value);
    setSaving(false);
    if (saved) setShow(false);
  };

  return (
    <>
      <button className={'status-pill ' + status} disabled={saving}
        aria-label={'Change status: ' + labels[status]} onClick={() => setShow(true)}>
        {labels[status] || status} <span aria-hidden='true'>&#8964;</span>
      </button>

      <Modal show={show} onHide={() => !saving && setShow(false)} centered>
        <Modal.Header closeButton={!saving}>
          <Modal.Title>Change Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Select aria-label="Task status" disabled={saving} value={status} onChange={handleStatusChange}>
            <option value='todo'>To Do</option>
            <option value='completed'>Completed</option>
            <option value='inprogress'>In Progress</option>
            <option value='pending'>Pending</option>
          </Form.Select>
        </Modal.Body>
        <Modal.Footer>
          {saving && <span role="status"><Spinner size="sm" /> Updating...</span>}
          <Button disabled={saving} variant='secondary' onClick={() => setShow(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default StatusBadge;
