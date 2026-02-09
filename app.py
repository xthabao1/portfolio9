from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import json
from datetime import datetime
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os

app = Flask(__name__)
CORS(app)

# Database Configuration
DATABASE = 'portfolio.db'
ADMIN_PASSWORD = 'admin123'  # Change this to your desired password

# Initialize Database
def init_db():
    conn = sqlite3.connect(DATABASE)
    c = conn.cursor()
    
    # Create profile table
    c.execute('''
        CREATE TABLE IF NOT EXISTS profile (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            bio TEXT,
            email TEXT,
            phone TEXT,
            birthday TEXT,
            address TEXT,
            about TEXT,
            contact_intro TEXT,
            profile_image TEXT,
            nav_about TEXT DEFAULT 'About',
            nav_resume TEXT DEFAULT 'Resume',
            nav_contact TEXT DEFAULT 'Contact',
            title_about TEXT DEFAULT 'About Me',
            title_resume TEXT DEFAULT 'My Resume',
            title_contact TEXT DEFAULT 'Contact Me',
            label_fullname TEXT DEFAULT 'Full Name',
            label_email TEXT DEFAULT 'Email Address',
            label_message TEXT DEFAULT 'Your Message',
            btn_send TEXT DEFAULT 'Send Message',
            btn_add_resume TEXT DEFAULT 'Add New Item',
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Create resume items table
    c.execute('''
        CREATE TABLE IF NOT EXISTS resume_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            date TEXT NOT NULL,
            description TEXT NOT NULL,
            image TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Create contact messages table
    c.execute('''
        CREATE TABLE IF NOT EXISTS contact_messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            full_name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # Insert default profile if not exists
    c.execute('SELECT COUNT(*) FROM profile')
    if c.fetchone()[0] == 0:
        c.execute('''
            INSERT INTO profile (name, bio, email, phone, birthday, address, about, contact_intro)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            'Your Name',
            'Short introduction about yourself...',
            'email@example.com',
            '+84 123 456 789',
            '01/01/2000',
            'Your Address',
            'Write your detailed introduction here. Tell your story, your passions, and what makes you unique...',
            'Feel free to reach out to me. I\'d love to hear from you...'
        ))
    
    conn.commit()
    conn.close()

# Helper function to get database connection
def get_db():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

# API Routes

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    password = data.get('password')
    
    if password == ADMIN_PASSWORD:
        return jsonify({'success': True, 'message': 'Login successful'})
    else:
        return jsonify({'success': False, 'message': 'Invalid password'}), 401

@app.route('/api/profile', methods=['GET', 'POST'])
def profile():
    if request.method == 'GET':
        conn = get_db()
        c = conn.cursor()
        c.execute('SELECT * FROM profile ORDER BY id DESC LIMIT 1')
        row = c.fetchone()
        conn.close()
        
        if row:
            profile_data = dict(row)
            return jsonify({'success': True, 'profile': profile_data})
        else:
            return jsonify({'success': False, 'message': 'No profile found'}), 404
    
    elif request.method == 'POST':
        data = request.json
        conn = get_db()
        c = conn.cursor()
        
        # Update profile
        c.execute('''
            UPDATE profile SET
                name = ?,
                bio = ?,
                email = ?,
                phone = ?,
                birthday = ?,
                address = ?,
                about = ?,
                contact_intro = ?,
                nav_about = ?,
                nav_resume = ?,
                nav_contact = ?,
                title_about = ?,
                title_resume = ?,
                title_contact = ?,
                label_fullname = ?,
                label_email = ?,
                label_message = ?,
                btn_send = ?,
                btn_add_resume = ?,
                updated_at = ?
            WHERE id = 1
        ''', (
            data.get('name'),
            data.get('bio'),
            data.get('email'),
            data.get('phone'),
            data.get('birthday'),
            data.get('address'),
            data.get('about'),
            data.get('contact_intro'),
            data.get('nav_about'),
            data.get('nav_resume'),
            data.get('nav_contact'),
            data.get('title_about'),
            data.get('title_resume'),
            data.get('title_contact'),
            data.get('label_fullname'),
            data.get('label_email'),
            data.get('label_message'),
            data.get('btn_send'),
            data.get('btn_add_resume'),
            datetime.now()
        ))
        
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Profile updated'})

@app.route('/api/profile/image', methods=['POST'])
def update_profile_image():
    data = request.json
    image = data.get('image')
    
    conn = get_db()
    c = conn.cursor()
    
    c.execute('''
        UPDATE profile SET
            profile_image = ?,
            updated_at = ?
        WHERE id = 1
    ''', (image, datetime.now()))
    
    conn.commit()
    conn.close()
    
    return jsonify({'success': True, 'message': 'Image updated'})

@app.route('/api/resume', methods=['GET', 'POST'])
def resume_items():
    if request.method == 'GET':
        conn = get_db()
        c = conn.cursor()
        c.execute('SELECT * FROM resume_items ORDER BY created_at DESC')
        rows = c.fetchall()
        conn.close()
        
        items = [dict(row) for row in rows]
        return jsonify({'success': True, 'items': items})
    
    elif request.method == 'POST':
        data = request.json
        conn = get_db()
        c = conn.cursor()
        
        c.execute('''
            INSERT INTO resume_items (title, date, description, image)
            VALUES (?, ?, ?, ?)
        ''', (
            data.get('title'),
            data.get('date'),
            data.get('description'),
            data.get('image')
        ))
        
        conn.commit()
        item_id = c.lastrowid
        conn.close()
        
        return jsonify({'success': True, 'message': 'Item created', 'id': item_id})

@app.route('/api/resume/<int:item_id>', methods=['GET', 'PUT', 'DELETE'])
def resume_item(item_id):
    if request.method == 'GET':
        conn = get_db()
        c = conn.cursor()
        c.execute('SELECT * FROM resume_items WHERE id = ?', (item_id,))
        row = c.fetchone()
        conn.close()
        
        if row:
            item = dict(row)
            return jsonify({'success': True, 'item': item})
        else:
            return jsonify({'success': False, 'message': 'Item not found'}), 404
    
    elif request.method == 'PUT':
        data = request.json
        conn = get_db()
        c = conn.cursor()
        
        c.execute('''
            UPDATE resume_items SET
                title = ?,
                date = ?,
                description = ?,
                image = ?,
                updated_at = ?
            WHERE id = ?
        ''', (
            data.get('title'),
            data.get('date'),
            data.get('description'),
            data.get('image'),
            datetime.now(),
            item_id
        ))
        
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Item updated'})
    
    elif request.method == 'DELETE':
        conn = get_db()
        c = conn.cursor()
        c.execute('DELETE FROM resume_items WHERE id = ?', (item_id,))
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Item deleted'})

@app.route('/api/contact', methods=['POST'])
def contact():
    data = request.json
    full_name = data.get('fullName')
    email = data.get('email')
    message = data.get('message')
    
    # Save to database
    conn = get_db()
    c = conn.cursor()
    
    c.execute('''
        INSERT INTO contact_messages (full_name, email, message)
        VALUES (?, ?, ?)
    ''', (full_name, email, message))
    
    conn.commit()
    conn.close()
    
    # Send email
    try:
        send_email(full_name, email, message)
        return jsonify({'success': True, 'message': 'Message sent successfully'})
    except Exception as e:
        print(f'Email error: {e}')
        return jsonify({'success': True, 'message': 'Message saved (email sending failed)'})

def send_email(full_name, from_email, message_text):
    """
    Send email to xthavan@gmail.com
    Note: You need to configure SMTP settings for this to work
    """
    recipient = 'xthavan@gmail.com'
    
    msg = MIMEMultipart()
    msg['From'] = from_email
    msg['To'] = recipient
    msg['Subject'] = f'Portfolio Contact from {full_name}'
    
    body = f"""
    New message from your portfolio website:
    
    Name: {full_name}
    Email: {from_email}
    
    Message:
    {message_text}
    """
    
    msg.attach(MIMEText(body, 'plain'))
    
    # SMTP Configuration (Update with your settings)
    # For Gmail, you need to enable "Less secure app access" or use App Password
    try:
        # Example for Gmail
        smtp_server = 'smtp.gmail.com'
        smtp_port = 587
        smtp_username = 'your-email@gmail.com'  # Update this
        smtp_password = 'your-app-password'      # Update this
        
        server = smtplib.SMTP(smtp_server, smtp_port)
        server.starttls()
        server.login(smtp_username, smtp_password)
        server.send_message(msg)
        server.quit()
        
        print('Email sent successfully')
    except Exception as e:
        print(f'Failed to send email: {e}')
        raise

@app.route('/api/messages', methods=['GET'])
def get_messages():
    """Get all contact messages (admin only)"""
    conn = get_db()
    c = conn.cursor()
    c.execute('SELECT * FROM contact_messages ORDER BY created_at DESC')
    rows = c.fetchall()
    conn.close()
    
    messages = [dict(row) for row in rows]
    return jsonify({'success': True, 'messages': messages})

# Initialize database on startup
if __name__ == '__main__':
    init_db()
    print('Database initialized')
    print('Starting Flask server on http://localhost:5000')
    print(f'Admin password: {ADMIN_PASSWORD}')
    app.run(debug=True, host='0.0.0.0', port=5000)
