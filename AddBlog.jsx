import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { addBlog } from '../features/blogs/blogSlice';

const AddBlog = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { isLoading } = useSelector((state) => state.blogs);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    } else if (formData.description.length > 5000) {
      newErrors.description = 'Description must be less than 5000 characters';
    }
    
    if (formData.imageUrl && !isValidUrl(formData.imageUrl)) {
      newErrors.imageUrl = 'Please enter a valid URL';
    }
    
    return newErrors;
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitting(false);
      return;
    }
    
    try {
      await dispatch(addBlog(formData)).unwrap();
      navigate('/my-blogs');
    } catch (error) {
      console.error('Failed to add blog:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleImageExample = () => {
    const exampleImages = [
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1073&q=80',
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80',
    ];
    const randomImage = exampleImages[Math.floor(Math.random() * exampleImages.length)];
    setFormData(prev => ({ ...prev, imageUrl: randomImage }));
  };

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="shadow-lg border-0">
            <Card.Header className="bg-primary text-white py-3">
              <h2 className="mb-0">
                <i className="bi bi-plus-circle me-2"></i>
                Create New Blog
              </h2>
              <p className="mb-0 opacity-75">
                Share your unique perspective with the world
              </p>
            </Card.Header>
            
            <Card.Body className="p-4">
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    <i className="bi bi-type me-1"></i>
                    Blog Title *
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    isInvalid={!!errors.title}
                    placeholder="Enter a compelling title for your blog"
                    maxLength={100}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.title}
                  </Form.Control.Feedback>
                  <div className="d-flex justify-content-between mt-1">
                    <Form.Text className="text-muted">
                      Maximum 100 characters
                    </Form.Text>
                    <small className={formData.title.length > 80 ? 'text-warning' : 'text-muted'}>
                      {formData.title.length}/100
                    </small>
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    <i className="bi bi-text-paragraph me-1"></i>
                    Blog Description *
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    name="description"
                    rows={8}
                    value={formData.description}
                    onChange={handleChange}
                    isInvalid={!!errors.description}
                    placeholder="Write your story here... Share your thoughts, ideas, and insights."
                    maxLength={5000}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.description}
                  </Form.Control.Feedback>
                  <div className="d-flex justify-content-between mt-1">
                    <Form.Text className="text-muted">
                      Minimum 10 characters, maximum 5000
                    </Form.Text>
                    <small className={formData.description.length > 4500 ? 'text-warning' : 'text-muted'}>
                      {formData.description.length}/5000
                    </small>
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Form.Label className="fw-bold mb-0">
                      <i className="bi bi-image me-1"></i>
                      Featured Image URL
                    </Form.Label>
                    <Button 
                      variant="outline-primary" 
                      size="sm"
                      onClick={handleImageExample}
                      type="button"
                    >
                      <i className="bi bi-shuffle me-1"></i>
                      Use Random Image
                    </Button>
                  </div>
                  <Form.Control
                    type="url"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleChange}
                    isInvalid={!!errors.imageUrl}
                    placeholder="https://example.com/your-image.jpg"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.imageUrl}
                  </Form.Control.Feedback>
                  <Form.Text className="text-muted">
                    Add a visually appealing image for your blog. If left blank, a default image will be used.
                  </Form.Text>
                  
                  {formData.imageUrl && (
                    <div className="mt-3">
                      <Form.Label className="fw-bold">Image Preview:</Form.Label>
                      <div className="border rounded p-3 bg-light">
                        <img
                          src={formData.imageUrl}
                          alt="Preview"
                          className="img-fluid rounded"
                          style={{ maxHeight: '200px' }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80';
                          }}
                        />
                      </div>
                    </div>
                  )}
                </Form.Group>

                <Alert variant="info" className="mb-4">
                  <i className="bi bi-info-circle me-2"></i>
                  Your blog will be visible to all users on the home page.
                </Alert>

                <div className="d-flex gap-3 justify-content-end pt-3 border-top">
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => navigate('/')}
                    type="button"
                  >
                    <i className="bi bi-x-circle me-1"></i>
                    Cancel
                  </Button>
                  <Button 
                    variant="primary" 
                    type="submit" 
                    disabled={isLoading || isSubmitting}
                    className="px-4"
                  >
                    {isLoading || isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Publishing...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-cloud-arrow-up me-1"></i>
                        Publish Blog
                      </>
                    )}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AddBlog;