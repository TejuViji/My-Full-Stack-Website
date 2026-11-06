age = int(input("What is your age? "))
student = input("Are you a student? (Yes/No)")
price = None
if student == "Yes" or student == "yes":
    student == True;
elif student == "No" or student == "no":
    student == False;
else:
    print("Please enter a yes or no answer")

if age < 5:
    price = 0
elif (age >= 5 and age <=12) or age >=65:
    price = 8
elif student == True:
    price = 10
else:
    price = 12

print(f"Your ticket price is: ${price}")
