#include <stdio.h>
#define max_size 3

int queue[max_size];
int front = -1, rear = -1;

int main() {
    int choice, item;
    printf("1.Enqueue\n2.Dequeue\n3.Display\n4.Exit\n");

    while (1) {
        printf("Enter your choice: ");
        scanf("%d", &choice);

        switch (choice) {
        case 1:
            if (rear == max_size - 1) {
                printf("Overflow! Queue is full.\n");
            } else {
                printf("Enter the element: ");
                scanf("%d", &item);
                if (front == -1)
                    front = rear = 0;
                else
                    rear++;
                queue[rear] = item;
                printf("Item inserted: %d\n", item);
            }
            break;

        case 2:
            if (front == -1) {
                printf("Underflow! Queue is empty.\n");
            } else {
                item = queue[front];
                if (front == rear)
                    front = rear = -1; 
                else
                    front++;
                printf("Item deleted: %d\n", item);
            }
            break;

        case 3:
            if (front == -1) {
                printf("Queue is empty.\n");
            } else {
                printf("Queue elements: ");
                for (int i = front; i <= rear; i++) {
                    printf("%d ", queue[i]); 
                }
                printf("\n");
            }
            break;

        case 4:
            printf("Exit\n");
            return 0;

        default:
            printf("Invalid choice!!\n");
        }
    }
}
