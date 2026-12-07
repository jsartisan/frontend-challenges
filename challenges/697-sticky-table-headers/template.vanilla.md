```css styles.css active
/* Write your styles here */
```

```js index.js hidden
import "./demo.css";
import "./styles.css";
```

```css demo.css hidden
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 2rem 1rem;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #1f2937;
  background: #f1f5f9;
}

h1 {
  margin: 0 auto 1.5rem;
  max-width: 960px;
  font-size: 1.5rem;
}

caption {
  padding: 0.75rem 1rem;
  font-size: 0.875rem;
  color: #475569;
}

th,
td {
  padding: 0.625rem 1rem;
}

thead th {
  font-size: 0.875rem;
  color: #fff;
}

tbody th {
  font-weight: 600;
}
```

```html index.html 
<!doctype html>
<html lang="en">
  <head>
    <title>Sticky Table Headers</title>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>

  <body>
    <main>
      <h1>Line 7 weekday timetable</h1>

      <div class="table-wrapper" role="region" aria-labelledby="timetable-caption" tabindex="0">
        <table class="timetable">
          <caption id="timetable-caption">Departure times for Line 7, Harbour Station to Airport Terminal</caption>
          <thead>
            <tr>
              <th scope="col">Stop</th>
              <th scope="col">Trip 101</th><th scope="col">Trip 102</th><th scope="col">Trip 103</th><th scope="col">Trip 104</th><th scope="col">Trip 105</th><th scope="col">Trip 106</th><th scope="col">Trip 107</th><th scope="col">Trip 108</th><th scope="col">Trip 109</th><th scope="col">Trip 110</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Harbour Station</th>
              <td>06:00</td><td>06:25</td><td>06:50</td><td>07:15</td><td>07:40</td><td>08:05</td><td>08:30</td><td>08:55</td><td>09:20</td><td>09:45</td>
            </tr>
            <tr>
              <th scope="row">Market Square</th>
              <td>06:04</td><td>06:29</td><td>06:54</td><td>07:19</td><td>07:44</td><td>08:09</td><td>08:34</td><td>08:59</td><td>09:24</td><td>09:49</td>
            </tr>
            <tr>
              <th scope="row">Old Town Gate</th>
              <td>06:07</td><td>06:32</td><td>06:57</td><td>07:22</td><td>07:47</td><td>08:12</td><td>08:37</td><td>09:02</td><td>09:27</td><td>09:52</td>
            </tr>
            <tr>
              <th scope="row">City Library</th>
              <td>06:12</td><td>06:37</td><td>07:02</td><td>07:27</td><td>07:52</td><td>08:17</td><td>08:42</td><td>09:07</td><td>09:32</td><td>09:57</td>
            </tr>
            <tr>
              <th scope="row">Riverside Park</th>
              <td>06:16</td><td>06:41</td><td>07:06</td><td>07:31</td><td>07:56</td><td>08:21</td><td>08:46</td><td>09:11</td><td>09:36</td><td>10:01</td>
            </tr>
            <tr>
              <th scope="row">Mill Street</th>
              <td>06:19</td><td>06:44</td><td>07:09</td><td>07:34</td><td>07:59</td><td>08:24</td><td>08:49</td><td>09:14</td><td>09:39</td><td>10:04</td>
            </tr>
            <tr>
              <th scope="row">University</th>
              <td>06:25</td><td>06:50</td><td>07:15</td><td>07:40</td><td>08:05</td><td>08:30</td><td>08:55</td><td>09:20</td><td>09:45</td><td>10:10</td>
            </tr>
            <tr>
              <th scope="row">General Hospital</th>
              <td>06:29</td><td>06:54</td><td>07:19</td><td>07:44</td><td>08:09</td><td>08:34</td><td>08:59</td><td>09:24</td><td>09:49</td><td>10:14</td>
            </tr>
            <tr>
              <th scope="row">Westfield Mall</th>
              <td>06:34</td><td>06:59</td><td>07:24</td><td>07:49</td><td>08:14</td><td>08:39</td><td>09:04</td><td>09:29</td><td>09:54</td><td>10:19</td>
            </tr>
            <tr>
              <th scope="row">Oak Avenue</th>
              <td>06:37</td><td>07:02</td><td>07:27</td><td>07:52</td><td>08:17</td><td>08:42</td><td>09:07</td><td>09:32</td><td>09:57</td><td>10:22</td>
            </tr>
            <tr>
              <th scope="row">Hillcrest</th>
              <td>06:41</td><td>07:06</td><td>07:31</td><td>07:56</td><td>08:21</td><td>08:46</td><td>09:11</td><td>09:36</td><td>10:01</td><td>10:26</td>
            </tr>
            <tr>
              <th scope="row">Airport Terminal</th>
              <td>06:50</td><td>07:15</td><td>07:40</td><td>08:05</td><td>08:30</td><td>08:55</td><td>09:20</td><td>09:45</td><td>10:10</td><td>10:35</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  </body>
</html>
```


