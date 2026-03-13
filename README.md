# Mail – Single Page Email Client

Mail is a **single-page web email client** built with **Django, Python, JavaScript, HTML, and CSS** as part of **:contentReference[oaicite:0]{index=0}**. It allows users to register, log in, compose, send, view, archive, and reply to emails — all stored within the app’s database (no real email servers are used).

Once signed in, users can:  
- **View their Inbox, Sent, and Archived mailboxes**, with emails displayed in reverse chronological order.  
- **Compose new emails** with recipients, subject, and body fields.  
- **Send emails** via JavaScript using a POST request to the API.  
- **Click an email to view its contents**, including sender, recipients, subject, timestamp, and body. Emails are automatically marked as read when opened.  
- **Archive and unarchive emails** using a toggle button for received messages (Sent emails cannot be archived).  
- **Reply to emails**, with the compose form pre-filled with recipient, subject (prefixed with “Re:” if necessary), and quoted body text.  
- Navigate seamlessly between mailboxes and compose views **without reloading the page**, using JavaScript to dynamically show and hide content.

The app uses a **fully documented API** for handling emails:  
- `GET /emails/<mailbox>` – Get all emails in a mailbox (`inbox`, `sent`, `archive`).  
- `GET /emails/<email_id>` – Get a single email by ID.  
- `POST /emails` – Send a new email.  
- `PUT /emails/<email_id>` – Update an email’s `read` or `archived` status.

**How to run the project:**  
- Download and unzip the distribution code  
- Open terminal and `cd` into the `mail` directory  
- Run `python manage.py makemigrations`  
- Run `python manage.py migrate`  
- Run `python manage.py runserver`  
- Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser to start using the app
