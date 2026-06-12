sequenceDiagram
    participant browser
    participant server

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa 
    activate server
    server-->>browser: Application JSON file ({"message":"note created"})
    deactivate server

    Note right of browser: The browser shows updated list (with new note) without re-rendering.