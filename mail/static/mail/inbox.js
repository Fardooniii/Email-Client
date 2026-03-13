document.addEventListener('DOMContentLoaded', function() {

  // Use buttons to toggle between views
  document.querySelector('#inbox').addEventListener('click', () => load_mailbox('inbox'));
  document.querySelector('#sent').addEventListener('click', () => load_mailbox('sent'));
  document.querySelector('#archived').addEventListener('click', () => load_mailbox('archive'));
  document.querySelector('#compose').addEventListener('click', compose_email);

  document.querySelector('#compose-form').addEventListener('submit', send_email);

  // By default, load the inbox
  load_mailbox('inbox');
});

function compose_email() {

  // Show compose view and hide other views
  document.querySelector('#emails-view').style.display = 'none';
  document.querySelector('#compose-view').style.display = 'block';
  document.querySelector('#email-view').style.display = 'none';

  // Clear out composition fields
  document.querySelector('#compose-recipients').value = '';
  document.querySelector('#compose-subject').value = '';
  document.querySelector('#compose-body').value = '';
}

function send_email(event) {
  event.preventDefault();

  const recipients = document.querySelector('#compose-recipients').value;
  const subject = document.querySelector('#compose-subject').value;
  const body = document.querySelector('#compose-body').value;

  fetch('/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      recipients: recipients,
      subject: subject,
      body: body
    })
  })
  .then(response => response.json())
  .then(result => {
    if (result.error) {
      alert(result.error);
    } else {
      load_mailbox('sent');
    }
  });
}

function load_mailbox(mailbox) {

  // Show the mailbox and hide other views
  document.querySelector('#emails-view').style.display = 'block';
  document.querySelector('#compose-view').style.display = 'none';
  document.querySelector('#email-view').style.display = 'none';

  // Show the mailbox name
  document.querySelector('#emails-view').innerHTML = `<h3>${mailbox.charAt(0).toUpperCase() + mailbox.slice(1)}</h3>`;

  fetch(`/emails/${mailbox}`)
  .then(response => response.json())
  .then(emails => {

    emails.forEach(email => {

      const div = document.createElement('div');
      div.className = 'email';

      if (email.read) {
        div.style.backgroundColor = 'lightgray';
      } else {
        div.style.backgroundColor = 'white';
      }

      div.innerHTML = `
        <strong>${email.sender}</strong>
        <span>${email.subject}</span>
        <span style="float:right">${email.timestamp}</span>
      `;

      div.addEventListener('click', () => view_email(email.id));

      document.querySelector('#emails-view').append(div);
    });
  });
}

function view_email(id) {

  fetch(`/emails/${id}`)
  .then(response => response.json())
  .then(email => {

    document.querySelector('#emails-view').style.display = 'none';
    document.querySelector('#compose-view').style.display = 'none';
    document.querySelector('#email-view').style.display = 'block';

    document.querySelector('#email-view').innerHTML = `
      <p><strong>From:</strong> ${email.sender}</p>
      <p><strong>To:</strong> ${email.recipients.join(", ")}</p>
      <p><strong>Subject:</strong> ${email.subject}</p>
      <p><strong>Timestamp:</strong> ${email.timestamp}</p>
      <button id="reply">Reply</button>
      ${email.archived === false && email.sender !== document.querySelector('h2').textContent ? '<button id="archive">Archive</button>' : ''}
      ${email.archived === true ? '<button id="unarchive">Unarchive</button>' : ''}
      <hr>
      <p>${email.body}</p>
    `;

    if (!email.read) {
      fetch(`/emails/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: true })
      });
    }

    if(document.querySelector('#archive')) {
      document.querySelector('#archive').addEventListener('click', () => {
        fetch(`/emails/${id}`, {
          method:'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ archived:true })
        })
        .then(() => load_mailbox('inbox'));
      });
    }

    if(document.querySelector('#unarchive')) {
      document.querySelector('#unarchive').addEventListener('click', () => {
        fetch(`/emails/${id}`, {
          method:'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ archived:false })
        })
        .then(() => load_mailbox('inbox'));
      });
    }

    document.querySelector('#reply').addEventListener('click', () => {
      compose_email();
      document.querySelector('#compose-recipients').value = email.sender;
      document.querySelector('#compose-subject').value = email.subject.startsWith('Re:') ? email.subject : 'Re: ' + email.subject;
      document.querySelector('#compose-body').value = `On ${email.timestamp} ${email.sender} wrote:\n${email.body}\n`;
    });
  });
}
