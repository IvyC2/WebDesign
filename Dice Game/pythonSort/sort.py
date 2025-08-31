
list1 = [2, 1, 5, 3, 9, 8, 6]
print(list1)

n = len(list1)

for i in range(0, n):
    kMin = i
    for j in range(i, n):
        if list1[j] < list1[kMin]:
            kMin = j
    if kMin != i:
        temp = list1[i]
        list1[i] = list1[kMin]
        list1[kMin] = temp
    print(list1)




print(list1)

