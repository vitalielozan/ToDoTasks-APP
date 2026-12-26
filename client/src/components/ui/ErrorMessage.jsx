import { Button } from 'react-bootstrap';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className='card task-card mx-auto mt-5 p-4 text-center align-items-center'
      style={{ maxWidth: '28rem' }}>
      <h2 className='h4'>Unable to load tasks</h2>
      <p className='card-text'>{message}</p>
      <Button variant='info' onClick={onRetry}>Try Again</Button>
    </div>
  );
}
