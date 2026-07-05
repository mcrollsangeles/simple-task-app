CREATE DATABASE IF NOT EXISTS `simple_task`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `simple_task`;

CREATE TABLE IF NOT EXISTS `agents` (
  `id`    INT          NOT NULL AUTO_INCREMENT,
  `name`  VARCHAR(100) NOT NULL,
  `title` VARCHAR(100) DEFAULT NULL COMMENT 'Role or department',
  `email` VARCHAR(150) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `tasks` (
  `id`             INT           NOT NULL AUTO_INCREMENT,
  `title`          VARCHAR(255)  NOT NULL             COMMENT 'Short summary of the issue',
  `description`    TEXT          NOT NULL             COMMENT 'Full details of the issue',
  `priority`       ENUM('Low', 'Medium', 'High', 'Critical') NOT NULL DEFAULT 'Medium',
  `category`       ENUM('IT', 'HR', 'Facilities')    NOT NULL DEFAULT 'IT',
  `requesterName`  VARCHAR(150)  NOT NULL             COMMENT 'Name of the person reporting the issue',
  `status`         ENUM('Open', 'In Progress', 'Resolved') NOT NULL DEFAULT 'Open',
  `assignedTo`     INT           DEFAULT NULL         COMMENT 'FK to agents.id',
  `createdAt`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_tasks_status` (`status`),
  KEY `idx_tasks_priority` (`priority`),
  KEY `idx_tasks_assigned` (`assignedTo`),
  CONSTRAINT `fk_tasks_assigned_to`
    FOREIGN KEY (`assignedTo`) REFERENCES `agents` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `comments` (
  `id`         INT           NOT NULL AUTO_INCREMENT,
  `taskId`     INT           NOT NULL             COMMENT 'FK to tasks.id',
  `authorName` VARCHAR(150)  NOT NULL             COMMENT 'Who wrote this comment',
  `comment`    TEXT          NOT NULL             COMMENT 'Comment or activity description',
  `createdAt`  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_comments_task` (`taskId`),
  CONSTRAINT `fk_comments_task`
    FOREIGN KEY (`taskId`) REFERENCES `tasks` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


INSERT INTO `agents` (`name`, `title`, `email`) VALUES
  ('Gandalf',       'Senior Support Agent',      'gandalf@simple-task.com'),
  ('Aragorn',       'Support Agent',             'aragorn@simple-task.com'),
  ('Legolas',       'IT Specialist',             'legolas@simple-task.com'),
  ('Gimli',         'Facilities Specialist',     'gimli@simple-task.com'),
  ('Frodo Baggins', 'Support Agent',             'frodo@simple-task.com'),
  ('Samwise Gamgee','Support Agent',             'samwise@simple-task.com'),
  ('Galadriel',     'Senior Support Agent',      'galadriel@simple-task.com'),
  ('Elrond',        'IT Specialist',             'elrond@simple-task.com'),
  ('Éowyn',         'HR Specialist',             'eowyn@simple-task.com'),
  ('Faramir',       'Support Agent',             'faramir@simple-task.com');
