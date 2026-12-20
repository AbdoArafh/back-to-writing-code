# Rotating 3d cube from scratch 

I'm impressed of what I managed to do this time, WOW!!!! 🎉🎉🎉

Simply what I did is doing some 3d maths and then projected a 3d cube on screen space and it looks good, maybe the performance isn't the best ever and I know that, but I made without AI, and mostly wrote the code from scratch (The browser canvas API I didn't write 😉)

## First Stage

I drew the cube as lines

![Lines only screenshot](./screenshots/lines-only.png)

## Second Stage

I drew the cube as a solid object with colored faces, and actually did z-sorting. I have only seen it in videos before and have never done any of this. I'm so happy now that it works 🎉

I know what I did insn't the best thing ever or the most complicated, but it's my progress and feels so good that I did by myself.

![Solid cube screenshot](./screenshots/colored-faces.png)

## Third Stage

I added one light in the scene that determines the brightness of the faces, used the custom functions I wrote like `Vec3.dot` for getting the dot product (There are a lot of learning material online if you don't understand what it's used for) and `normalized` and much more. What I love the most is that everything clicks together like puzzle. It's very satisfiying to have a system that just works

![Solid cube under light](./screenshots/with-light.webp)

I love how the progress is moving now and really excisted for more
