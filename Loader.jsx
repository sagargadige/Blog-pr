import { Spinner, Card } from 'react-bootstrap';

const Loader = ({ size = 'medium', text = 'Loading...', variant = 'primary' }) => {
  const spinnerSize = size === 'small' ? 'sm' : size === 'large' ? undefined : undefined;
  
  return (
    <div className="d-flex flex-column justify-content-center align-items-center p-5">
      <Spinner 
        animation="border" 
        role="status" 
        variant={variant}
        size={spinnerSize}
        style={size === 'large' ? { width: '4rem', height: '4rem' } : {}}
      >
        <span className="visually-hidden">{text}</span>
      </Spinner>
      {text && (
        <p className="mt-3 text-muted">{text}</p>
      )}
    </div>
  );
};

export const PageLoader = () => (
  <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
    <Loader size="large" text="Loading BlogApp..." variant="primary" />
  </div>
);

export const CardLoader = () => (
  <Card className="blog-card h-100 shadow-sm border-light">
    <div className="blog-image bg-light" style={{ height: '200px' }}></div>
    <Card.Body>
      <div className="placeholder-glow">
        <span className="placeholder col-8 bg-secondary mb-2" style={{ height: '24px' }}></span>
        <span className="placeholder col-12 bg-light mb-2" style={{ height: '60px' }}></span>
        <div className="d-flex justify-content-between">
          <span className="placeholder col-4 bg-light" style={{ height: '20px' }}></span>
          <span className="placeholder col-4 bg-light" style={{ height: '20px' }}></span>
        </div>
      </div>
    </Card.Body>
  </Card>
);

export default Loader;