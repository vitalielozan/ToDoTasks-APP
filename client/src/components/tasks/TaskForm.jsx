import { useState } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import { limits, statuses, validateTask } from '../../../../taskRules.mjs';
import { status } from '../../constants/constants.js';

const fields = [
  { name: 'taskName', label: 'Task Name', placeholder: 'Enter task name' },
  { name: 'dueDate', label: 'Due Date', type: 'date' },
  { name: 'taskDetails', label: 'Task Details', as: 'textarea', rows: 4, placeholder: 'Enter details' },
];

export default function TaskForm({ initial, onSave, isSubmitting, onCancel }) {
  const [values, setValues] = useState(initial ?? {
    taskName: '', taskDetails: '', dueDate: '', status: status.TODO,
  });
  const [touched, setTouched] = useState({});
  const { data, errors, isValid } = validateTask(values, initial?.dueDate);

  function handleInputChange({ target: { name, value } }) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isValid && !isSubmitting) onSave(data);
  }

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <fieldset disabled={isSubmitting}>
        {fields.map(({ name, label, ...props }) => {
          const error = touched[name] && errors[name];
          const max = limits[name]?.[1];
          return (
            <Form.Group key={name} className='mb-3' controlId={name}>
              <Form.Label>{label}</Form.Label>
              <Form.Control
                {...props}
                required
                name={name}
                value={values[name]}
                onChange={handleInputChange}
                onBlur={() => setTouched((prev) => ({ ...prev, [name]: true }))}
                isInvalid={Boolean(error)}
                aria-invalid={Boolean(error)}
                aria-describedby={name + '-hint'}
              />
              <div id={name + '-hint'} className='d-flex gap-2 mt-1 small'>
                <span className='text-danger-emphasis' aria-live='polite'>{error}</span>
                {max && <span className='ms-auto text-body-secondary'>{data[name].length}/{max}</span>}
              </div>
            </Form.Group>
          );
        })}
        {(!initial || !statuses.includes(initial.status)) && <Form.Group className='mb-3' controlId='status'>
          <Form.Label>Status</Form.Label>
          <Form.Select
            name='status'
            value={values.status}
            onChange={handleInputChange}
          >
            <option value={status.TODO}>To Do</option>
            <option value={status.INPROGRESS}>In Progress</option>
            <option value={status.PENDING}>Pending</option>
            <option value={status.COMPLETED}>Completed</option>
          </Form.Select>
          {errors.status && <small className='text-danger-emphasis'>{errors.status}</small>}
        </Form.Group>}

        <div className='d-flex justify-content-end gap-2'>
          {onCancel && <Button variant='secondary' onClick={onCancel}>Cancel</Button>}
          <Button type='submit' disabled={!isValid}>
            {isSubmitting && <Spinner size='sm' />}{' '}
            {initial ? (isSubmitting ? 'Saving...' : 'Save Changes')
              : (isSubmitting ? 'Creating...' : 'Add Task')}
          </Button>
        </div>
      </fieldset>
    </Form>
  );
}
