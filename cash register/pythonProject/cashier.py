cash = float(input("Please input cash: "))
price = 3.26

list1 = []
cash_list = []
charge_list = [100, 20, 10, 5, 1, 0.25, 0.1, 0.05, 0.01]


charge_count = 0

cid = [
    ['PENNY', 1.01],
    ['NICKEL', 2.05],
    ['DIME', 3.1],
    ['QUARTER', 4.25],
    ['ONE', 90],
    ['FIVE', 55],
    ['TEN', 20],
    ['TWENTY', 60],
    ['ONE HUNDRED', 100]
]

# count how much cash received
remain = cash
for i in range(0, len(charge_list)):
    if remain >= charge_list[i]:
        counter = remain // charge_list[i]
        remain = remain % charge_list[i]
    else:
        counter = 0
    cash_list.append(counter)


cash_list.reverse()
print(f'cash list: {cash_list}')



charge = cash - price
if charge > 0:
    remain = charge % 100
    num_100 = charge // 100
    list1.append(num_100)
    if remain > 0:
        num_20 = remain // 20
        remain = remain % 20
        list1.append(num_20)
        if remain > 0:
            num_10 = remain // 10
            remain = remain % 10
            list1.append(num_10)
            if remain > 0:
                num_5 = remain // 5
                remain = remain % 5
                list1.append(num_5)
                if remain > 0:
                    num_1 = remain // 1
                    remain = remain % 1
                    list1.append(num_1)
                    # if remain > 0:
                    #     num_1 = remain // 1
                    #     remain = remain % 1
                    #     list1.append()
                    if remain > 0:
                        num_0_25 = remain // 0.25
                        remain = remain % 0.25
                        list1.append(num_0_25)
                        if remain > 0:
                            num_0_1 = remain // 0.1
                            remain = remain % 0.1
                            list1.append(num_0_1)
                            if remain > 0:
                                num_0_05 = remain // 0.05
                                remain = remain % 0.05
                                list1.append(num_0_05)
                                if remain > 0:
                                    num_0_01 = remain // 0.01
                                    remain = remain % 0.01
                                    list1.append(num_0_01)


print(list1)

# reverse the list 1
for i in range(len(list1) - 1, 0, -1):
    print(list1[i], end=",")

print("reverse list 1: ")
print(list1)

# multiply with the charge list
for j in range(0, len(list1)):
    charge_count += list1[j] * charge_list[j]
    print(charge_count, end=", ")


print()

# get the charge count
print(charge_count)

charge_list.reverse()
list1.reverse()

# 1. sub the cash in charge
for i in range(0, len(cid)):
    cid[i][1] -= list1[i] * charge_list[i]
    if cid[i][1] < 0:
        print("Status: INSUFFICIENT_FUNDS")
        break

print(f'cid round1: {cid}')

# 2. add the cash in to the list
for i in range(0, len(cid)):
    if cash_list[i] != 0:
        cid[i][1] += cash_list[i] * charge_list[i]

print(f'after charge: {cid}')

# 测试是否小于0 如果小于0 那么提示金额不足



# 测试是否是exact money是的话需要提示。
