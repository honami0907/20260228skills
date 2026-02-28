urls=(
"https://images.unsplash.com/photo-1594631252845-29fc4cc8c0a5?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1534484042856-32fcbcda6c53?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1590403163155-27eb326fc4d3?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1608528577891-eb0559d18e24?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1517409419131-09436ff315fa?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1584990347449-a6eb9e13b4c9?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?auto=format&fit=crop&q=80&w=400&h=400"
"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=400&h=400"
)
for u in "${urls[@]}"; do
  echo "$(curl -s -I -o /dev/null -w '%{http_code}' "$u") - $u"
done
