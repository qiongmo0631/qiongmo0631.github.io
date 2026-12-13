---
title: "第五周周报"
published: 2026-12-13
description: "PHP 反序列化：序列化格式、public/protected/private 的差异，以及魔术方法的调用顺序。"
image: 'cover.jpg'
tags: [CTF, PHP, 反序列化, 周报]
direction: ["Web"]
category: 周报
draft: false
lang: ''
---


这周学php反序列化

## php反序列化

PHP反序列化漏洞是一种常见的安全漏洞，它涉及到PHP语言中对象的序列化和反序列化机制。在PHP中，序列化是将对象转换为字符串的过程，以便于存储或传输。反序列化则是将字符串还原为对象的过程。当反序列化的过程中使用了用户可控的数据，就可能产生反序列化漏洞。

在PHP中，序列化使用*serialize()*函数，它可以将对象中的成员变量转换成字符串。反序列化使用*unserialize()*函数，它可以将*serialize()*生成的字符串重新还原为对象中的成员变量。序列化的目的主要是为了方便数据的传输和存储，常用于缓存，如session缓存和cookie等。

序列化后的字符串格式通常包含对象的名称、长度、属性个数以及属性名和属性值。例如，一个简单的类*Test*序列化后的字符串可能如下所示：

```
O:4:"Test":3:{s:1:"a";s:5:"ThisA";s:4:"\0*\0b";s:5:"ThisB";s:7:"\0Test\0c";s:5:"ThisC";}
```

这里，*O*表示对象，*4*表示类名*Test*的长度，*3*表示对象中有3个成员变量，接着是每个成员的类型、名称和值。

### 漏洞产生原因

PHP反序列化漏洞的产生主要是因为反序列化时使用了用户可控的数据。如果攻击者能够控制反序列化的输入数据，就可能构造恶意的序列化字符串，从而在应用程序将这个字符串反序列化为对象后，执行攻击者指定的操作，如代码执行、任意文件读取等。

此外，PHP类中的魔术方法，如*__construct*、*__destruct*、*__toString*、*__sleep*和*__wakeup*等，在某些情况下会自动调用。如果攻击者能够通过构造恶意的序列化字符串来触发这些魔术方法，就可能利用这些方法执行恶意代码或操作。

### 什么是php序列化

serialize()将一个对象转换成一个字符串，unserialize()将字符串还原成一个对象

通过序列化与反序列化我们可以很方便的在PHP中进行对象的传递。本质上反序列化是没有危害的。但是如果用户对数据可控那就可以利用反序列化构造payload攻击

```php
<?php
highlight_file(__FILE__);
class sunset{
    public $flag='flag{asdadasd}';
    public $name='makabaka';
    public $age='18';
}

$ctfer=new sunset(); //实例化一个对象
echo serialize($ctfer);
?>
```

- 返回结果

```
O:6:"sunset":3:{s:4:"flag";s:14:"flag{asdadasd}";s:4:"name";s:8:"makabaka";s:3:"age";s:2:"18";}
```

- O代表对象，这里是序列化的一个对象，要序列化数组的就用A
- 6表示的是类的长度
- sunset表示对是类名
- 3表示类里面有3个属性也称为变量
- s表示字符串的长度`这里的flag表示属性`
- 比如`s:4:"flag"` 这里表示的是 flag属性名（变量名）为4个字符串长度 字符串 属性长度 属性值

### 什么是反序列化

这里是把上面序列化之后返回的数据进行反序列化

![反序列化输出](img-14.png)

```php
$str='O:6:"sunset":3:{s:4:"flag";s:14:"flag{asdadasd}";s:4:"name";s:8:"makabaka";s:3:"age";s:2:"18";}'; $a=unserialize($str); var_dump($a);
```

### PHP中public、protected、private的区别对比

#### public

public修饰的属性和方法可以在任何地方被访问，包括类的内部、子类和外部代码。

示例:

```php
<?php
class Person {
  public $name;

  public function sayHello() {
    echo "Hello!";
  }
}

$person = new Person();
echo $person->name; // 可以直接访问 public 属性
$person->sayHello(); // 可以直接调用 public 方法
?>
```

输出Hello！

#### protected

protected修饰的属性和方法只能在当前类及其子类中被访问，外部的代码访问不了

```php
<?php
highlight_file(__FILE__);
class Person {
    protected $name;

    protected function sayHello() {
      echo "Hello!";
    }
  }

  class Student extends Person {
    public function showName() {
      echo $this->name; // 子类可以访问 protected 属性
      $this->sayHello(); // 子类可以调用 protected 方法
    }
  }

  $student = new Student();
  $student->showName(); // 可以访问父类的 protected 属性和方法
  echo $student->name; // 外部代码不能访问 protected 属性  会显示错误
  $student->sayHello(); // 外部代码不能调用 protected 方法 会显示错误
?>
```

![img](img-01.png)

#### private

private修饰的属性和方法只能在当前类中被访问，子类和外部代码不能访问。

```php
<?php
highlight_file(__FILE__);
class Person {
    private $name;

    private function sayHello() {
      echo "Hello!";
    }
  }

  class Student extends Person {
    public function showName() {
      echo $this->name; // 子类不能访问父类的 private 属性
      $this->sayHello(); // 子类不能调用父类的 private 方法
    }
  }

  $person = new Person();
  echo $person->name; // 外部代码不能访问 private 属性 会发生报错
  $person->sayHello(); // 外部代码不能调用 private 方法 会发生报错

?>
```

![img](img-02.png)

### 魔术方法

#### 常见的魔术方法

```php
__construct()//创建对象时触发
__destruct() //对象被销毁时触发
__call() //在对象上下文中调用不可访问的方法时触发
__callStatic() //在静态上下文中调用不可访问的方法时触发
__get() //用于从不可访问的属性读取数据
__set() //用于将数据写入不可访问的属性
__isset() //在不可访问的属性上调用isset()或empty()触发
__unset() //在不可访问的属性上使用unset()时触发
__invoke() //当脚本尝试将对象调用为函数时触发
```

#### __sleep（）

`__sleep()` 方法是 PHP 中的一个魔术方法（magic method），用于在对象被序列化（serialized）时触发。在这个方法中，你可以指定哪些属性需要被序列化，哪些属性不需要被序列化。

具体来说，当调用 `serialize()` 函数将一个对象序列化时，PHP 会先自动调用对象的 `__sleep()` 方法，该方法需要返回一个数组，包含需要被序列化的属性名。然后 PHP 会将这些属性序列化成字符串。

假设有一个 `User` 类，它有一个私有属性 `$password`，你不希望在序列化对象时将密码属性暴露出来。那么你可以在 `User` 类中实现 `__sleep()` 方法

```php
<?php
highlight_file(__FILE__);
class User {
    private $username;
    private $password;

    public function __construct($username, $password) {
        $this->username = $username;
        $this->password = $password;
    }

    public function __sleep() {
        return array('username');
    }
}

$user = new User('john', '123456');
$serialized = serialize($user);
echo $serialized;
```

![img](img-03.png)

在上面的例子中，`User` 类的 `__sleep()` 方法返回了一个只包含 `$username` 属性名的数组，这意味着在序列化对象时，只有用户名会被序列化。如果你运行上面的代码，你会看到输出的序列化字符串只包含了 `username` 属性的值。

关于序列化后的字符串中 `s:14:"Userusername";s:4:"john";` 中的 `s:14`，实际上是指 "Userusername" 的长度为 12 个字符，而不是 10 或 14 个字符。这是因为在 PHP 序列化字符串中，每个字符串的前面都会有一个类似 `s:6:` 的字符串长度标识，表示该字符串的长度为 6 个字符。这个字符串长度标识包括 `s:`、冒号和数字长度，加起来占用了 4 个字符，所以实际上字符串长度标识的长度为字符串长度加 2。在您的输出结果中，`s:14:"Userusername";s:4:"john";` 中的

#### __wakeup()

unserialize() 会检查是否存在一个 wakeup() 方法。如果存在，则会先调用 __wakeup 方法，预先准备对象需要的资源 而`wakeup()` 用于在从字符串反序列化为对象时自动调用。一个 PHP 对象被序列化成字符串并存储在文件、数据库或者通过网络传输时，我们可以使用 `unserialize()` 函数将其反序列化为一个 PHP 对象。在这个过程中，PHP 会自动调用该对象的 `__wakeup()` 方法，对其进行初始化。

`__wakeup()` 方法的作用是对一个对象进行一些必要的初始化操作。例如，如果一个对象中包含了一些需要进行身份验证的属性，那么在从字符串反序列化为对象时，就可以在 `__wakeup()` 方法中进行身份验证。或者如果一个对象中包含了一些需要在每次初始化时计算的属性，也可以在 `__wakeup()` 方法中进行计算

示例1：

```php
<?php
highlight_file(__FILE__);
class User {
    private $username;
    private $password;

    public function __construct($username, $password) {
        $this->username = $username;
        $this->password = $password;
    }

    public function __sleep() {
        return array('username', 'password');
    }

    public function __wakeup() {
        if (!$this->authenticate()) {
            throw new Exception("Authentication failed");
        }
    }

    private function authenticate() {
        // 进行身份验证
    }
}

$user = new User('john', '123456');
$serialized = serialize($user);
$unserialized = unserialize($serialized);
```

在上面的示例中`User` 类实现了 `__sleep()` 和 `__wakeup()` 方法。`__sleep()` 方法返回了一个包含 `username` 和 `password` 属性名的数组，表示只有这两个属性需要被序列化。`__wakeup()` 方法会调用 `authenticate()` 方法进行身份验证。如果身份验证失败，则会抛出一个异常。

实例2:

```php
<?php
highlight_file(__FILE__);
class Caiji{
    public function __construct($ID, $sex, $age){
        $this->ID = $ID;
        $this->sex = $sex;
        $this->age = $age;
        $this->info = sprintf("ID: %s, age: %d, sex: %s", $this->ID, $this->sex, $this->age);
    }

    public function getInfo(){
        echo $this->info . '<br>';
    }
    /**
     * serialize前调用 用于删选需要被序列化存储的成员变量
     * @return array [description]
     */
    public function __sleep(){
        echo __METHOD__ . '<br>';
        return ['ID', 'sex', 'age'];
    }
    /**
     * unserialize前调用 用于预先准备对象资源
     */
    public function __wakeup(){
        echo __METHOD__ . '<br>';
        $this->info = sprintf("ID: %s, age: %d, sex: %s", $this->ID, $this->sex, $this->age);
    }
}

$me = new Caiji('Sunset', 20, 'man');

$me->getInfo();
//存在__sleep(函数，$info属性不会被存储
$temp = serialize($me);
echo $temp . '<br>';

$me = unserialize($temp);
//__wakeup()组装的$info
$me->getInfo();

?>
```

- 输出结果

[![img](img-04.png)](img-04.png)

注：示例均取自网络

#### __toString()

__toString() 方法用于一个类被当成字符串时应怎样回应。例如 echo $obj; 应该显示些什么。此方法必须返回一个字符串，否则将发出一条 E_RECOVERABLE_ERROR 级别的致命错误。

示例:

```php
<?php
highlight_file(__FILE__);
class Person {
    public $name;
    public $age;

    public function __construct($name, $age) {
        $this->name = $name;
        $this->age = $age;
        $this-> info=sprintf("name:%s,age:%s",$this->name,$this->age);
    }

    public function __toString() {
        return $this->info;
    }
}

$person = new Person("John", 30);
echo '__toString:'.$person.'<br>'; 

?>
```

[![img](img-05.png)](img-05.png)

#### __destruct()

`__destruct` 方法是 PHP 中的一个特殊方法，用于在对象实例被销毁时自动调用。该方法通常用于清理对象所占用的资源，例如关闭数据库连接、释放文件句柄等。

示例：

```php
class Example {
  private $resource;

  public function __construct() {
    $this->resource = fopen('example.txt', 'w');//打开文件
  }

  public function write($text) {
    fwrite($this->resource, $text);
  }

  public function __destruct() {
    fclose($this->resource);
  }
}

// 创建实例并写入文件
$example = new Example();
$example->write('Big hacker!!!');

// 实例销毁时，__destruct 方法会自动关闭文件句柄
```

在上面的示例中，`Example` 类的构造函数打开了一个文件，并将其保存在 `$resource` 属性中。`write` 方法使用该文件句柄将文本写入文件中。

当 `$example` 实例被销毁时，`__destruct` 方法会自动调用，关闭文件句柄以释放资源。这意味着在 `write` 方法执行后，即使没有调用 `fclose` 方法关闭文件，该文件也会被正确地关闭

- 关于示例在上面时候被销毁

具体`$example->write('Hello, world!');` 执`$example` 变量，`$example` 对象将会被销毁，并且 `__destruct` 方法会被自动调用，关闭文件句柄。如果在此之后仍然有其他变量引用 `$example` 对象，那么对象不会被销毁，直到所有引用都被释放为止。

对象的生命周期取决于它的引用计数，只有当所有引用都被释放后，对象才会被销毁。`__destruct` 方法会在对象销毁时自动调用，用于执行清理操作。

#### 魔术方法运行的先后顺序

##### `__construct()和__destruct()`

- `construct`:当对象创建时会被调用，是在new对象时才调用，`unserialize` 时不对被自动调用
- `destruct()` : 当对象被销毁时自动调用，有新的对象创建 之后会自动销毁 相当于调用了`__construct` 后一定会调用`__destruct` 现在传入一个对象，他后面被销毁时会调用 `destruct`

**实例**:

```php
 <?php
highlight_file(__FILE__);
class sunset{
    public $name='makabaka';
        function __construct()
        {
            echo "调用"."__construct";
            echo "<br>";
        }
        function __destruct()
        {
            echo "调用"."__destruct";
            echo "<br>";
        }
}
$a= new sunset();
echo serialize($a);
echo "<br>";
?>

调用__construct
O:6:"sunset":1:{s:4:"name";s:8:"makabaka";}
调用__destruct
```

[![img](img-06.png)](img-06.png)

创建对象`sunset` 调用 `__construct` 序列号之后调用`__destruct`销毁对象

[**![img](img-07.png)**](img-07.png)

##### `__sleep()` 和`__wakeup()`

- `__sleep()` 在对象被序列化之前调用
- `__wakeup()` 在对象被反序列化之前调用

示例：

```php
<?php
highlight_file(__FILE__);
class sunset{
    public $name='makabaka';
        function __construct()
        {
            echo "调用"."__construct";
            echo "<br>";
        }
        function __destruct()
        {
            echo "调用"."__destruct";
            echo "<br>";
        }
        function __sleep()
        {
            echo "调用"."__sleep";
            echo "<br>";
            return array("name");
        }
        function __wakeup()
        {
            echo "调用"."__wakeup";
            echo "<br>";
        }
}
$a= new sunset();
echo serialize($a);
$b=$_GET['b'];
echo "<br>";
unserialize($b);
?>
```

[![img](img-08.png)](img-08.png)

这里可以看出在序列化之前调用了`__sleep` 方法然后进行销毁

```php
<?php
highlight_file(__FILE__);

class sunset {
    public $name = 'makabaka';

    function __construct() {
        echo "调用 " . __METHOD__;
        echo "<br>";
    }

    function __destruct() {
        echo "调用 " . __METHOD__;
        echo "<br>";
    }

    function __sleep() {
        echo "调用 " . __METHOD__;
        echo "<br>";
        return array("name");
    }

    function __wakeup() {
        echo "调用 " . __METHOD__;
        echo "<br>";
    }
}

if (isset($_POST['submit'])) {
    $b = $_POST['a'];
    unserialize($b);
}

?>

<form method="POST">
    <input type="text" name="a" value='O:6:"sunset":1:{s:4:"name";s:8:"makabaka";}'>
    <input type="submit" name="submit" value="提交">
</form>
```

[![img](img-09.png)](img-09.png)

这里我们直接提交序列化的内容就调用了`__wakeup`

##### `__toString()`

> __toString作为pop链关键的一步，很容易被调用。当对象被当作字符串的时候，`__toString()` 会被调用，不管对象有没有被打印出来，在对象被操作的时候，对象在和其他的字符串做比较的时候也会被调用。

1. `echo($obj)` 或 `print($obj)` 打印**对象**时会触发
2. 反序列化**对象**与字符串连接时
3. 反序列化**对象**参与格式化字符串时
4. 反序列化**对象**与**字符串**进行**==**比较时(多为**preg_match正则匹配**)，因为php进行弱比较时会转换参数类型，相当于都转换成字符串进行比较
5. 反序列化**对象**参与格式化sql语句时，绑定参数时(用的少)
6. 反序列化**对象**经过php字符串函数时，如strlen(),addslashes()时(用的少)
7. 在in_array()方法中，第一个参数是**反序列化对象**，第二个参数的数组中有tostring返回的字符串的时候tostring会被调用
8. 反序列化的**对象**作为class_exists()的参数的时候(用的少)

```php
<?php
highlight_file(__FILE__);

class sunset {
    public $name = 'makabaka';

    function __construct() {
        echo "调用 " ." __construct()";
        echo "<br>";
    }

    function __destruct() {
        echo "调用 " . "__destruct()";
        echo "<br>";
    }

    function __toString() {
        echo "调用 " . "__toString";
        echo "<br>";
        return array("name");
    }

}
$a= new sunset();
echo $a;
```

[![img](img-10.png)](img-10.png)

##### `__invoke()`

```
__invoke`：当尝试以调用**函数**的方式调用一个**对象**时，`__invoke()`方法会被自动调用，而调用函数的方式就是在后面加上`()`，当我们看到像`return $function();`这种语句时，就应该意识到后面可能会调用`__invoke()`，下图是直接在对象后面加`()`调用`(这个魔术方法只在PHP 5.3.0 及以上版本有效)
<?php
highlight_file(__FILE__);

class sunset {
    public $name = 'makabaka';

    function __construct() {
        echo "调用 " ." __construct()";
        echo "<br>";
    }

    function __destruct() {
        echo "调用 " . "__destruct()";
        echo "<br>";
    }
    function __invoke() {
        echo "调用 " . "__invoke";
        echo "<br>";
    }
}
$a= new sunset();
$a();
```

[![img](img-11.png)](img-11.png)

##### `__get()和__set()`

- `__get()`：从**不可访问的属性中**读取数据，或者说是调用一个类及其父类方法中未定义属性时
- `__set()`：当给一个未定义的属性赋值时，或者修改一个不能被修改的属性时(`private protected`)(用的不多)

```php
<?php
highlight_file(__FILE__);
class sunset {
    public $name = 'makabaka';
    public $str = 'hello';

    function __construct() {
        echo "调用 " ." __construct()";
        echo "<br>";
    }

    function __destruct() {
        echo "调用 " . "__destruct()";
        echo "<br>";
    }
    function __get($b) {
        echo "调用 " . "__get";
        echo "<br>";
        return $this->str;
    }
}

$a= new sunset();
echo $a->makk;
```

[![img](img-12.png)](img-12.png)

这里创建一个对象调用了`__construct` 然后echo 指向的mkk没有被定义然后调用`__get()`

##### `__call()`和`__callStatic()`

- `__call`：在对象中调用类中不存在的方法时，或者是不可访问方法时被调用
- `__callStatic`：在静态上下文中调用一个不可访问静态方法时被调用

```php
<?php
highlight_file(__FILE__);
class sunset {
    public $name = 'makabaka';
    public $str = 'hello';

    function __construct() {
        echo "调用 " ." __construct()";
        echo "<br>";
    }

    function __destruct() {
        echo "调用 " . "__destruct()";
        echo "<br>";
    }
    function __call($b,$q) {
        echo "调用 " . "__call";
        echo "<br>";
        return $this->str;
    }
}

$a= new sunset();
echo $a->makk();
```

[![img](img-13.png)](img-13.png)

```
这里调用makk（）方法不存在调用__call
```

##### 其他魔术方法

```markdown
__isset()：当对不可访问属性调用isset()或empty()时调用
__unset()：当对不可访问属性调用unset()时被调用。
__set_state()：调用var_export()导出类时，此静态方法会被调用。
__clone()：当对象复制完成时调用
__autoload()：尝试加载未定义的类
__debugInfo()：打印所需调试信息
```

## 告

这周在准备一些考试，没有特别弄CTF，打算买个服务器，搭个靶场

就先这样吧

