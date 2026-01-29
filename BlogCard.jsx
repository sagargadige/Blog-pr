import { Card, Button, Badge } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { likeBlog } from '../features/blogs/blogSlice';
import { format } from 'date-fns';

const BlogCard = ({ blog, isOwner = false, onEdit, onDelete, showActions = true }) => {
  const dispatch = useDispatch();

  const handleLike = () => {
    dispatch(likeBlog(blog.id));
  };

  const formattedDate = format(new Date(blog.createdAt), 'MMM dd, yyyy');
  const formattedUpdatedDate = blog.updatedAt 
    ? format(new Date(blog.updatedAt), 'MMM dd, yyyy')
    : null;

  return (
    <Card className="blog-card h-100 shadow-sm border-light">
      <Card.Img 
        variant="top" 
        src={blog.imageUrl} 
        alt={blog.title}
        className="blog-image"
      />
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="mb-1">{blog.title}</Card.Title>
          {showActions && isOwner && (
            <div className="d-flex">
              <Button 
                variant="outline-primary" 
                size="sm" 
                className="me-2"
                onClick={() => onEdit(blog)}
              >
                <i className="bi bi-pencil"></i>
              </Button>
              <Button 
                variant="outline-danger" 
                size="sm"
                onClick={() => onDelete(blog.id)}
              >
                <i className="bi bi-trash"></i>
              </Button>
            </div>
          )}
        </div>
        
        <Card.Text className="text-truncate-3 text-muted mb-3 flex-grow-1">
          {blog.description}
        </Card.Text>
        
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <small className="text-muted">
              <i className="bi bi-person-fill me-1"></i>
              <span className="fw-medium">{blog.authorName}</span>
            </small>
            <small className="text-muted">
              <i className="bi bi-calendar me-1"></i>
              {formattedDate}
            </small>
          </div>
          
          <div className="d-flex justify-content-between align-items-center">
            <Button 
              variant="outline-danger" 
              size="sm"
              onClick={handleLike}
            >
              <i className="bi bi-heart me-1"></i>
              Like {blog.likes > 0 && <Badge bg="danger">{blog.likes}</Badge>}
            </Button>
            
            {formattedUpdatedDate && blog.updatedAt !== blog.createdAt && (
              <small className="text-muted">
                Updated: {formattedUpdatedDate}
              </small>
            )}
          </div>
        </div>
      </Card.Body>
    </Card>
  );
};

export default BlogCard;