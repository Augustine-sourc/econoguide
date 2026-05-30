create table chat_history
(
    id         int auto_increment
        primary key,
    question   varchar(2000) not null,
    answer     varchar(5000) not null,
    created_at timestamp        not null
);