import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Alert, Modal } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBlogs, updateBlog, deleteBlog } from '../features/blogs/blogSlice';
import BlogCard from './components/BlogCard';
import { PageLoader } from '../components/Loader';

const MyBlogs = () => {
  const { blogs, isLoading } = useSelector((state) => state.blogs);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [editingBlog, setEditingBlog] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
  });
  const [errors, setErrors] = useState({});
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState(null);

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  const myBlogs = blogs.filter(blog => blog.authorId === user?.id);

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title,
      description: blog.description,
      imageUrl: blog.imageUrl,
    });
    setErrors({});
    setShowEditModal(true);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    try {
      await dispatch(updateBlog({
        id: editingBlog.id,
        ...formData,
      })).unwrap();
      handleCloseEditModal();
    } catch (error) {
      console.error('Failed to update blog:', error);
    }
  };

  const handleDelete = (id) => {
    setBlogToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    try {
      await dispatch(deleteBlog(blogToDelete)).unwrap();
      setShowDeleteModal(false);
      setBlogToDelete(null);
    } catch (error) {
      console.error('Failed to delete blog:', error);
    }
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingBlog(null);
    setFormData({ title: '', description: '', imageUrl: '' });
    setErrors({});
  };

  if (isLoading && blogs.length === 0) {
    return <PageLoader />;
  }

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <h1 className="display-5 fw-bold text-primary mb-3">
            <i className="bi bi-journals me-2"></i>
            My Blogs
          </h1>
          <p className="lead text-muted">
            Manage and edit your published stories
          </p>
        </Col>
      </Row>

      {/* Edit Blog Modal */}
      <Modal show={showEditModal} onHide={handleCloseEditModal} size="lg">
        <Modal.Header closeButton className="bg-primary text-white">
          <Modal.Title>
            <i className="bi bi-pencil-square me-2"></i>
            Edit Blog
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title *</Form.Label>
              <Form.Control
                type="text"
                value={formData.title}
                onChange={(e) => {
                  setFormData({ ...formData, title: e.target.value });
                  if (errors.title) setErrors({ ...errors, title: '' });
                }}
                isInvalid={!!errors.title}
                placeholder="Enter blog title"
              />
              <Form.Control.Feedback type="invalid">
                {errors.title}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                value={formData.description}
                onChange={(e) => {
                  setFormData({ ...formData, description: e.target.value });
                  if (errors.description) setErrors({ ...errors, description: '' });
                }}
                isInvalid={!!errors.description}
                placeholder="Write your blog content here..."
              />
              <Form.Control.Feedback type="invalid">
                {errors.description}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="url"
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
              <Form.Text className="text-muted">
                Leave blank to keep current image
              </Form.Text>
            </Form.Group>

            {formData.imageUrl && (
              <div className="mb-3">
                <Form.Label>Image Preview:</Form.Label>
                <div className="border rounded p-2">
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

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={handleCloseEditModal}>
                Cancel
              </Button>
              <Button variant="primary" type="submit" disabled={isLoading}>
                {isLoading ? 'Updating...' : 'Update Blog'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton className="bg-danger text-white">
          <Modal.Title>
            <i className="bi bi-exclamation-triangle me-2"></i>
            Confirm Delete
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="lead">
            Are you sure you want to delete this blog? This action cannot be undone.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete} disabled={isLoading}>
            {isLoading ? 'Deleting...' : 'Delete Blog'}
          </Button>
        </Modal.Footer>
      </Modal>

      {myBlogs.length === 0 ? (
        <Row>
          <Col>
            <Alert variant="info" className="text-center py-5">
              <div className="mb-4">
                <i className="bi bi-journal-plus display-1 text-info"></i>
              </div>
              <h3 className="mb-3">
                You haven't published any blogs yet
              </h3>
              <p className="mb-4">
                Start sharing your thoughts and stories with the world. Your first blog post is just a click away!
              </p>
              <Button 
                as="a" 
                href="/add-blog" 
                variant="primary" 
                size="lg"
              >
                <i className="bi bi-plus-circle me-2"></i>
                Create Your First Blog
              </Button>
            </Alert>
          </Col>
        </Row>
      ) : (
        <>
          <Row className="mb-4">
            <Col>
              <Alert variant="success" className="d-flex align-items-center">
                <i className="bi bi-info-circle me-2 display-6"></i>
                <div>
                  <h5 className="mb-1">You have published {myBlogs.length} blog{myBlogs.length !== 1 ? 's' : ''}</h5>
                  <p className="mb-0">Click on the edit or delete buttons to manage your blogs</p>
                </div>
              </Alert>
            </Col>
          </Row>

          <Row xs={1} md={2} lg={3} className="g-4">
            {myBlogs.map((blog) => (
              <Col key={blog.id}>
                <BlogCard
                  blog={blog}
                  isOwner={true}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </Col>
            ))}
          </Row>
        </>
      )}
    </Container>
  );
};

export default MyBlogs;