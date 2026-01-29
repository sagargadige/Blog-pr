import { useEffect, useState } from 'react';
import { Container, Row, Col, Form, Alert, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBlogs } from '../features/blogs/blogSlice';
import BlogCard from './components/BlogCard';
import { PageLoader, CardLoader } from '../components/Loader';

const Home = () => {
  const { blogs, isLoading } = useSelector((state) => state.blogs);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchBlogs());
  }, [dispatch]);

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.authorName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading && blogs.length === 0) {
    return <PageLoader />;
  }

  return (
    <Container className="py-5">
      <Row className="mb-5">
        <Col>
          <h1 className="display-5 fw-bold text-primary mb-3">
            <i className="bi bi-journal-text me-2"></i>
            Discover Amazing Blogs
          </h1>
          <p className="lead text-muted mb-4">
            Explore stories, ideas, and insights from our vibrant community of writers
          </p>
          
          <div className="mb-4">
            <div className="input-group">
              <span className="input-group-text bg-primary text-white">
                <i className="bi bi-search"></i>
              </span>
              <Form.Control
                type="text"
                placeholder="Search blogs by title, content, or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border-primary"
              />
            </div>
          </div>
        </Col>
      </Row>

      {filteredBlogs.length === 0 ? (
        <Row>
          <Col>
            <Alert variant="info" className="text-center py-5">
              <div className="mb-4">
                <i className="bi bi-journal-x display-1 text-info"></i>
              </div>
              <h3 className="mb-3">
                {searchTerm ? 'No blogs found' : 'No blogs yet'}
              </h3>
              <p className="mb-4">
                {searchTerm 
                  ? 'Try different search terms'
                  : 'Be the first to share your story with the world!'
                }
              </p>
              {!searchTerm && user && (
                <Button 
                  as="a" 
                  href="/add-blog" 
                  variant="primary" 
                  size="lg"
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Write Your First Blog
                </Button>
              )}
            </Alert>
          </Col>
        </Row>
      ) : (
        <>
          <Row className="mb-4">
            <Col>
              <p className="text-muted">
                <i className="bi bi-filter me-1"></i>
                Showing {filteredBlogs.length} blog{filteredBlogs.length !== 1 ? 's' : ''}
                {searchTerm && ` for "${searchTerm}"`}
              </p>
            </Col>
          </Row>

          <Row xs={1} md={2} lg={3} className="g-4">
            {isLoading && blogs.length > 0 ? (
              // Show skeleton loaders for additional content
              Array.from({ length: 3 }).map((_, index) => (
                <Col key={`loader-${index}`}>
                  <CardLoader />
                </Col>
              ))
            ) : (
              filteredBlogs.map((blog) => (
                <Col key={blog.id}>
                  <BlogCard
                    blog={blog}
                    isOwner={user?.id === blog.authorId}
                    onEdit={() => {}}
                    onDelete={() => {}}
                    showActions={false}
                  />
                </Col>
              ))
            )}
          </Row>
        </>
      )}
    </Container>
  );
};

export default Home;