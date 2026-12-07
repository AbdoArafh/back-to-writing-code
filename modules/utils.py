from os import mkdir


def try_mkdir(name):
    try:
        mkdir(name)
    except:
        pass
