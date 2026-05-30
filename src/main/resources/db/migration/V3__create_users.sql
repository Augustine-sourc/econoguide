create table users
(
    id         int auto_increment primary key,
    name       varchar(100)  not null,
    email      varchar(150)  not null unique,
    password   varchar(255)  not null,
    created_at timestamp     not null default current_timestamp
);

alter table chat_history
    add column user_id int null,
    add constraint fk_chat_history_user foreign key (user_id) references users (id);
