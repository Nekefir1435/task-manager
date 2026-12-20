# Скрипт выгружает все задачи из PostgreSQL и сохраняет их в CSV-файл.
#
# Настройки подключения берутся из переменных окружения, чтобы не хранить
# пароль прямо в коде. Перед запуском нужно их задать (см. README).
#
# Запуск (Windows PowerShell):
#   $env:DB_PASSWORD="вашпароль"
#   python export_tasks.py

import csv
import os
import sys
import psycopg2

# Настройки подключения к базе данных.
# os.getenv("ИМЯ", "значение по умолчанию")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_USER = os.getenv("DB_USER", "postgres")
DB_PASSWORD = os.getenv("DB_PASSWORD", "")
DB_NAME = os.getenv("DB_NAME", "task_manager")

OUTPUT_FILE = "tasks.csv"


def main():
    try:
        # Подключаемся к базе
        connection = psycopg2.connect(
            host=DB_HOST,
            port=DB_PORT,
            user=DB_USER,
            password=DB_PASSWORD,
            dbname=DB_NAME,
        )
    except Exception as error:
        print("Не удалось подключиться к базе данных:", error)
        # Код 1 сообщает backend'у, что выгрузка не удалась
        sys.exit(1)

    cursor = connection.cursor()

    # Берём все задачи
    cursor.execute("SELECT id, title, description, status, created_at FROM tasks ORDER BY id")
    tasks = cursor.fetchall()

    # Записываем в CSV
    # utf-8-sig нужен, чтобы Excel правильно показывал русские буквы
    with open(OUTPUT_FILE, "w", newline="", encoding="utf-8-sig") as file:
        writer = csv.writer(file)
        # Заголовок таблицы
        writer.writerow(["id", "title", "description", "status", "created_at"])
        # Строки с задачами
        for task in tasks:
            writer.writerow(task)

    cursor.close()
    connection.close()

    print("Готово! Сохранено задач:", len(tasks))
    print("Файл:", OUTPUT_FILE)


if __name__ == "__main__":
    main()
