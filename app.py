from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    code = 'print("Hello World")'
    return render_template("index.html", code=code)

if __name__ == "__main__":
    app.run(debug=True)
