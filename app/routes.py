from flask import render_template

def init_routes(app):
    
    @app.route('/')
    def index():
        return render_template('index.html', title='Inicio')
    
    # @app.route('/vocabulary')
    # def vocabulary():
    #     return render_template('vocabulary.html', title='Vocabulario')
    
    # @app.route('/grammar')
    # def grammar():
    #     return render_template('grammar.html', title='Gramática')
    
    # @app.route('/exercises')
    # def exercises():
    #     return render_template('exercises.html', title='Ejercicios')