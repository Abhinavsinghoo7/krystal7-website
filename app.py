import os
from flask import Flask, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_admin import Admin
from flask_admin.contrib.sqla import ModelView
from flask_cors import CORS

# --- 1. INITIAL SETUP ---
basedir = os.path.abspath(os.path.dirname(__file__))

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# --- Database Configuration ---
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'blog.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = 'krystal7-is-the-best-change-this-later' # Important for security

db = SQLAlchemy(app)

# --- 2. DATABASE MODEL DEFINITION ---
# This class defines the structure of the 'blog_post' table in our database.
class BlogPost(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(150), nullable=False, unique=True)
    image_url = db.Column(db.String(300), nullable=False)
    excerpt = db.Column(db.Text, nullable=False)
    published_date = db.Column(db.String(20), nullable=False) # e.g., "Jul 20"

    def __repr__(self):
        return f'<BlogPost {self.title}>'

# --- 3. ADMIN PANEL SETUP ---
# This creates the '/admin' dashboard.
admin = Admin(app, name='Krystal7 Admin Panel', template_mode='bootstrap3')

# This adds a section to the admin panel for managing "Blog Posts".
# It automatically provides Create, Edit, and Delete functionality.
admin.add_view(ModelView(BlogPost, db.session))

# --- 4. PUBLIC API ENDPOINT ---
# This creates the public URL that your website will use to fetch blog data.
@app.route('/api/blogs')
def get_blogs():
    # Fetch all blog posts from the database, ordering the newest ones first.
    posts = BlogPost.query.order_by(BlogPost.id.desc()).all()
    
    # Format the data into a clean list of dictionaries (JSON format).
    blog_list = []
    for post in posts:
        blog_list.append({
            'title': post.title,
            'imageUrl': post.image_url,
            'excerpt': post.excerpt,
            'date': post.published_date
        })
        
    return jsonify(blog_list)

# --- 5. MAIN WEBSITE ROUTE ---
# This serves your main website
@app.route('/')
def home():
    return app.send_static_file('index.html')

# --- 5. INITIALIZE AND RUN THE APP ---
if __name__ == '__main__':
    # This command creates the database file and tables if they don't exist.
    with app.app_context():
        db.create_all()
    
    # This starts the web server.
    app.run(debug=True, port=5000)
