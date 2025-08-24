import os
from flask import Flask, render_template, request, jsonify
import logging

# Configure logging
logging.basicConfig(level=logging.DEBUG)

app = Flask(__name__)
app.secret_key = os.environ.get("SESSION_SECRET", "sparkbubble-dev-key-2025")

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/contact', methods=['POST'])
def contact():
    """Handle contact form submissions"""
    try:
        name = request.form.get('name')
        email = request.form.get('email')
        company = request.form.get('company', '')
        service = request.form.get('service', '')
        message = request.form.get('message')
        
        # Validate required fields
        if not all([name, email, message]):
            return jsonify({'success': False, 'message': 'Name, email, and message are required'}), 400
        
        # Basic email validation
        import re
        email_pattern = r'^[^\s@]+@[^\s@]+\.[^\s@]+$'
        if not re.match(email_pattern, email):
            return jsonify({'success': False, 'message': 'Please enter a valid email address'}), 400
        
        # Log the submission details
        logging.info(f"Contact form submission:")
        logging.info(f"  Name: {name}")
        logging.info(f"  Email: {email}")
        logging.info(f"  Company: {company}")
        logging.info(f"  Service: {service}")
        logging.info(f"  Message: {message[:100]}...")
        
        # In a real implementation, you would:
        # - Save to database
        # - Send notification email
        # - Integrate with CRM
        # - Send auto-reply email
        
        return jsonify({'success': True, 'message': 'Message sent successfully!'})
    
    except Exception as e:
        logging.error(f"Contact form error: {str(e)}")
        return jsonify({'success': False, 'message': 'An error occurred. Please try again.'}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
