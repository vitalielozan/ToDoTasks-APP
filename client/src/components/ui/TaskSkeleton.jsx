import { Col, Row, Placeholder } from 'react-bootstrap';

export default function TaskSkeleton() {
  return (
    <div role='status'>
      <span className='visually-hidden'>Loading tasks...</span>
      <Row className='g-4' aria-hidden='true'>
        {Array.from({ length: 6 }, (_, index) => (
          <Col key={index} xs={12} md={6} lg={4}>
            <Placeholder as='div' animation='glow' className='card task-card d-block p-4'>
              <Placeholder xs={4} size='lg' className='mb-4 rounded' />
              <Placeholder xs={11} className='rounded' />
              <Placeholder xs={8} className='rounded' />
              <div className='mt-4 d-flex justify-content-between'>
                <Placeholder xs={4} size='sm' />
                <Placeholder xs={2} size='sm' />
              </div>
            </Placeholder>
          </Col>
        ))}
      </Row>
    </div>
  );
}
