alter table chat_history
    add column session_id varchar(36) null;

create index idx_chat_history_session_id on chat_history (session_id);
